#include "around.h"

#include <Arduino.h>

#include <algorithm>

#include "app.h"
#include "core/camera_match.h"

namespace around {

using namespace mc;

static constexpr uint32_t kFreshMs = 300000;  // what can still be hunted

const char* title(Group g) {
  static const char* const names[] = {"Trackers", "Cameras", "Flipper Zeros", "Skimmer parts", "Hacking tools", "Other Bluetooth", "WiFi networks", "On your WiFi"};
  if (g == AllBluetooth) return "Bluetooth";
  return g < GroupCount ? names[g] : "";
}

static Topic topicFor(Group g, bool flock, bool glasses) {
  static const Topic of[] = {Topic::Trackers, Topic::Cameras, Topic::Flipper, Topic::Skimmer, Topic::Tools, Topic::Gadgets, Topic::Networks, Topic::NewDevice};
  return flock ? Topic::PlateCameras : glasses ? Topic::Glasses : of[g];
}

// all: also what went quiet a few minutes ago or was cleared.
static void walk(void (*fn)(const Item&, void*), void* ctx, bool all) {
  uint32_t now = millis();
  const BleRecord* r = app.ble.records();
  for (int i = 0; i < BleDetector::kMax; i++) {
    if (all ? !r[i].used || now - r[i].lastSeen > kFreshMs : !r[i].near(now)) continue;
    Item it;
    it.mac = r[i].mac; it.source = r[i].source; it.rssi = r[i].rssi;
    it.minutes = uint16_t((r[i].lastSeen - r[i].firstSeen) / 60000);
    it.ownerNear = ownerNear(r[i].kind);
    const char* what = bleKindName(r[i].kind);
    it.group = isTracker(r[i].kind) ? Trackers : isCamera(r[i].kind) ? Cameras : r[i].kind == BleKind::Flipper ? Flippers
               : r[i].kind == BleKind::SkimmerModule ? Skimmers : OtherBluetooth;
    it.topic = topicFor(it.group, r[i].kind == BleKind::FlockGear, r[i].kind == BleKind::CameraGlasses || r[i].kind == BleKind::MetaGear);
    char title[40];
    bleTitle(r[i], title, sizeof(title));
    it.named = title[0] != 0;
    snprintf(it.name, sizeof(it.name), "%.32s", it.named ? title : "Unnamed device");
    if (r[i].name[0]) {
      if (what[0] && r[i].kind != BleKind::PopUp) snprintf(it.what, sizeof(it.what), "%s", what);
      else { char says[40]; describe(r[i].clues, r[i].mac, r[i].privateAddress, says, sizeof(says)); snprintf(it.what, sizeof(it.what), "%.27s", says); }
    }
    it.ago = now - r[i].lastSeen;
    fn(it, ctx);
  }
  const ApRecord* a = app.wifi.aps();
  for (int i = 0; i < WifiDetector::kMaxAps; i++) {
    if (all ? !a[i].used || now - a[i].lastSeen > kFreshMs : !a[i].near(now)) continue;
    Item it;
    it.mac = a[i].bssid; it.source = Source::Wifi; it.rssi = a[i].rssi; it.channel = a[i].channel;
    const char* maker = cameraMaker(a[i].bssid);
    const char* tool = attackTool(a[i].bssid, a[i].ssid);
    bool flock = flockWifi(a[i].bssid, a[i].ssid);
    it.group = tool ? Tools : maker || flock || cameraSsid(a[i].ssid) ? Cameras : Networks;
    it.topic = topicFor(it.group, flock && !tool, false);
    snprintf(it.name, sizeof(it.name), "%s", tool ? tool : flock ? "Flock Safety camera" : a[i].ssid[0] ? a[i].ssid : maker ? maker : "Hidden network");
    if (const char* b = brandOf(a[i].bssid)) snprintf(it.what, sizeof(it.what), "%s", b);
    it.ago = now - a[i].lastSeen;
    fn(it, ctx);
  }
  LanHost* h = app.lan.hosts();
  for (int i = 0; i < LanDetector::kMaxHosts; i++) {
    if (!h[i].used || (h[i].hidden && !all)) continue;
    bool camera = cameraMaker(h[i].mac) || h[i].rtsp;
    Item it;
    char title[40];
    lanTitle(h[i], h[i].mac == app.lan.gatewayMac(), title, sizeof(title));
    snprintf(it.name, sizeof(it.name), "%.32s", title);
    if (const char* b = h[i].name[0] ? brandOf(h[i].mac) : nullptr) snprintf(it.what, sizeof(it.what), "%s", b);
    it.mac = h[i].mac; it.source = Source::Lan; it.ip = h[i].ip; it.ago = now - h[i].lastSeen;
    it.group = Cameras; it.topic = Topic::Cameras;
    if (camera) fn(it, ctx);  // cameras are in both lists
    it.group = OnWifi;
    if (!camera) it.topic = Topic::NewDevice;
    fn(it, ctx);
  }
}

void each(void (*fn)(const Item&, void*), void* ctx) { walk(fn, ctx, false); }

int bluetooth() {
  int n = 0;
  each([](const Item& i, void* c) { *static_cast<int*>(c) += i.source == Source::Ble || i.source == Source::Classic; }, &n);
  return n;
}

void clear() { app.ble.hideAll(); app.wifi.hideAll(); app.lan.hideAll(); }

void count(int out[GroupCount]) {
  for (int i = 0; i < GroupCount; i++) out[i] = 0;
  each([](const Item& i, void* c) { static_cast<int*>(c)[i.group]++; }, out);
}

int unusual(int out[OtherBluetooth]) {
  struct Tally { int* out; int total; } t = {out, 0};
  for (int i = 0; i < OtherBluetooth; i++) out[i] = 0;
  each([](const Item& i, void* c) {
    Tally& q = *static_cast<Tally*>(c);
    if (i.group >= OtherBluetooth || i.ownerNear) return;
    const ListEntry* l = app.lists.match(i.mac, i.group == Flippers ? i.name : nullptr);
    if (l && l->kind == ListKind::Allow) return;
    q.out[i.group]++; q.total++;
  }, &t);
  return t.total;
}

// Devices that say what they are come first, then the strongest. Addresses break ties, so the order is always the same.
struct Key { Mac mac; bool named; int8_t rssi; uint32_t ip; };
static bool before(const Key& a, const Key& b) {
  if (a.ip != b.ip) return a.ip < b.ip;
  if (a.named != b.named) return a.named;
  return a.rssi != b.rssi ? a.rssi > b.rssi : memcmp(a.mac.b, b.mac.b, 6) < 0;
}

int page(Group g, int start, Item* out, int want) {
  static constexpr int kMost = std::max(BleDetector::kMax, std::max(WifiDetector::kMaxAps, LanDetector::kMaxHosts) * 2);
  static Key keys[kMost];
  struct Work { Group g; int n, start, end; Item* out; } w = {g, 0, start, 0, out};
  static auto fits = [](Group g, const Item& i) { return g == AllBluetooth ? i.source == Source::Ble || i.source == Source::Classic : i.group == g; };
  each([](const Item& i, void* c) {
    Work& q = *static_cast<Work*>(c);
    if (fits(q.g, i) && q.n < kMost) keys[q.n++] = {i.mac, i.named, i.rssi ? i.rssi : int8_t(-100), i.source == Source::Lan ? i.ip : 0};
  }, &w);
  if (start >= w.n) return 0;
  w.end = std::min(w.n, start + want);
  std::partial_sort(keys, keys + w.end, keys + w.n, before);
  each([](const Item& i, void* c) {
    Work& q = *static_cast<Work*>(c);
    if (!fits(q.g, i)) return;
    for (int k = q.start; k < q.end; k++) if (keys[k].mac == i.mac && (keys[k].ip != 0) == (i.source == Source::Lan && i.ip)) q.out[k - q.start] = i;
  }, &w);
  return w.end - start;
}

bool find(const Mac& m, Item& out) {
  struct Want { Mac m; Item* out; bool found; } w = {m, &out, false};
  walk([](const Item& it, void* c) { Want& q = *static_cast<Want*>(c); if (!q.found && it.mac == q.m) { *q.out = it; q.found = true; } }, &w, true);
  return w.found;
}

}  // namespace around
