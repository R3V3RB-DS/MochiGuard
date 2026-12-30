// What happened and when. Holds the newest events and drops the oldest by itself.
#pragma once
#include "types.h"

namespace mc {

struct JournalEntry {
  uint32_t clock = 0;  // seconds since 1970. Below kRealTime: seconds since this start, as the time was not known yet
  Mac mac;
  Threat threat = Threat::Count;
  Source source = Source::Wifi;
  int8_t rssi = 0;
  char name[21] = {0};
  // There is one real device behind this, on the air, that a fox hunt could follow.
  bool huntable() const {
    return !mac.isZero() && threat != Threat::Deauth && threat != Threat::DeauthNearby &&
           threat != Threat::ClonedAp && threat != Threat::AuthFlood;
  }
  static constexpr uint32_t kRealTime = 1700000000;
  uint32_t when() const { return clock >= kRealTime ? clock : 0; }  // 0 = unknown
};

class Journal {
 public:
  static constexpr int kMax = 60;
  void add(const Event& e, uint32_t clock);
  // The time has just become known, so events since this start can be dated.
  void clockSet(uint32_t clock, uint32_t uptimeSec);
  int size() const { return n_; }
  const JournalEntry& at(int newestFirst) const { return e_[n_ - 1 - newestFirst]; }
  void clear() { n_ = pending_ = 0; changed_ = true; }
  // How many of the newest entries still have to go on the memory card.
  int pending() const { return pending_; }
  void written(int count) { pending_ -= count < pending_ ? count : pending_; }
  bool changed() { bool c = changed_; changed_ = false; return c; }
  const void* blob() const { return e_; }
  size_t blobSize() const { return size_t(n_) * sizeof(JournalEntry); }
  bool load(const void* data, size_t len);
 private:
  JournalEntry e_[kMax];  // oldest first
  int n_ = 0, pending_ = 0;
  bool changed_ = false;
};

}  // namespace mc
