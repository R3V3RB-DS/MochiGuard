// What MochiGuard can hear right now, sorted by type. Used by the screen, and to feed the heroes.
#pragma once
#include "core/guide.h"

namespace around {
enum Group : uint8_t { Trackers, Cameras, Flippers, Skimmers, Tools, OtherBluetooth, Networks, OnWifi, GroupCount,
  AllBluetooth };  // the last one is every Bluetooth device, whatever its type
const char* title(Group g);
struct Item {
  mc::Mac mac;
  mc::Source source = mc::Source::Ble;
  Group group = OtherBluetooth;
  mc::Topic topic = mc::Topic::Gadgets;
  char name[33] = {0};    // what it calls itself, or what it is
  char what[28] = {0};    // what it is, when the name does not say
  int8_t rssi = 0;
  uint8_t channel = 0;
  uint16_t minutes = 0;   // how long it has been near, for Bluetooth
  bool named = true;      // false when it does not say what it is
  uint32_t ip = 0;        // for devices on your WiFi
  uint32_t ago = 0;       // milliseconds since it was heard
  bool ownerNear = false; // a tracker whose owner is close by
};
// Calls fn for everything that is near now: heard in the last minute or so, see near() of each kind.
void each(void (*fn)(const Item& i, void* ctx), void* ctx);
void count(int out[GroupCount]);
// Trackers, cameras, Flippers, skimmers and tools that are neither allowed nor with their owner.
int unusual(int out[OtherBluetooth]);
// Every Bluetooth device, whatever its type.
int bluetooth();
// Empties the counters and lists. They fill up again as devices are heard. Detection, lists and points don't notice.
void clear();
// Items of a group from number start on, strongest first. Returns how many there were.
int page(Group g, int start, Item* out, int want);
// Also finds what went quiet up to five minutes ago.
bool find(const mc::Mac& m, Item& out);
}
