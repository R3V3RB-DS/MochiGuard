#include "camera_match.h"

#include "camera_ouis.h"

namespace mc {

const char* cameraMaker(const Mac& m) {
  uint32_t o = m.oui();
  size_t lo = 0, hi = kCameraOuiCount;
  while (lo < hi) {
    size_t mid = (lo + hi) / 2;
    if (kCameraOuis[mid].oui == o) return kCameraMakers[kCameraOuis[mid].maker];
    if (kCameraOuis[mid].oui < o) lo = mid + 1; else hi = mid;
  }
  return nullptr;
}

static bool startsWithNoCase(const char* s, const char* prefix) {
  for (; *prefix; s++, prefix++) {
    char a = *s, b = *prefix;
    if (a >= 'a' && a <= 'z') a = char(a - 32);
    if (a != b) return false;
  }
  return true;
}

static bool allOf(const char* s, size_t n, bool hex) {
  if (strlen(s) != n) return false;
  for (; *s; s++) {
    bool digit = *s >= '0' && *s <= '9', letter = (*s >= 'a' && *s <= 'f') || (*s >= 'A' && *s <= 'F');
    if (!digit && !(hex && letter)) return false;
  }
  return true;
}

// Names and address block from public research into these cameras. Many also use
// WiFi parts shared with other products, which would give false alarms.
bool flockWifi(const Mac& m, const char* s) {
  return m.oui() == 0xB41E52 || (startsWithNoCase(s, "FLOCK-") && allOf(s + 6, 6, true)) ||
         !strcmp(s, "test_flck") || !strcmp(s, "Flock Camera net.") || !strcmp(s, "FS Ext Battery");
}
const char* attackTool(const Mac& m, const char* s) {
  if (m.oui() == 0x001337 || (!strncmp(s, "Pineapple_", 10) && allOf(s + 10, 4, true))) return "WiFi Pineapple";
  if (!strcmp(s, "pwned")) return "ESP8266 Deauther";
  if (!strcmp(s, "MarauderOTA")) return "ESP32 Marauder";
  if (!strcmp(s, "O.MG")) return "O.MG cable";
  return nullptr;
}

bool flockBluetoothName(const char* s) {
  return !strcmp(s, "FS Ext Battery") || (!strncmp(s, "Penguin-", 8) && allOf(s + 8, 10, false));
}

bool cameraSsid(const char* s) {
  static const char* const kPrefixes[] = {
    "IPCAM", "IPC-", "IPC_", "IP_CAM", "HDWIFICAM", "WIFICAM", "WIFI_CAM", "SPYCAM", "MINICAM",
    "ESP32-CAM", "CAMERA-", "CAMERA_", "P2PCAM", "EZVIZ_", "REOLINK", "DAP-CAM",
    "TAPO_CAM", "LOOKCAM", "HDMINICAM", "GWIPC", "YDXJ_", "ARLO_VMB_",
  };
  size_t n = strlen(s);
  if (n > 4 && !strcmp(s + n - 4, ".OSC")) return true;  // 360 degree cameras
  if (!strncmp(s, "GP", 2) && allOf(s + 2, 8, false)) return true;  // GoPro
  if (!strncmp(s, "MV", 2) && allOf(s + 2, 8, false)) return true;  // V380 mini cameras
  for (const char* p : kPrefixes) if (startsWithNoCase(s, p)) return true;
  return false;
}

}  // namespace mc
