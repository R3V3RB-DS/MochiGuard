// Guesses whether a device is a camera from its maker or its WiFi name.
#pragma once
#include "types.h"

namespace mc {
// Camera maker for this address, or nullptr.
const char* cameraMaker(const Mac& m);
// True for names that cameras use for their own setup hotspot.
bool cameraSsid(const char* ssid);
// Flock Safety number plate cameras, by the maker's address or their own network names.
bool flockWifi(const Mac& bssid, const char* ssid);
// Hotspots of WiFi attack tools. Returns the tool's name, or nullptr.
const char* attackTool(const Mac& bssid, const char* ssid);
bool flockBluetoothName(const char* name);
}
