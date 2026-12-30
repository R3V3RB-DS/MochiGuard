#include "journal.h"

namespace mc {

void Journal::add(const Event& ev, uint32_t clock) {
  if (n_ == kMax) {
    for (int i = 1; i < kMax; i++) e_[i - 1] = e_[i];
    n_--;
  }
  JournalEntry& e = e_[n_++];
  e = JournalEntry();
  e.clock = clock;
  e.mac = ev.mac;
  e.threat = ev.threat;
  e.source = ev.source;
  e.rssi = ev.rssi;
  snprintf(e.name, sizeof(e.name), "%s", ev.name);
  changed_ = true;
  if (pending_ < kMax) pending_++;
}

void Journal::clockSet(uint32_t clock, uint32_t uptimeSec) {
  for (int i = 0; i < n_; i++) {
    JournalEntry& e = e_[i];
    if (!e.clock || e.when() || e.clock > uptimeSec) continue;
    e.clock = clock - (uptimeSec - e.clock);
    changed_ = true;
  }
}

bool Journal::load(const void* data, size_t len) {
  if (len % sizeof(JournalEntry) || len / sizeof(JournalEntry) > size_t(kMax)) return false;
  memcpy(static_cast<void*>(e_), data, len);
  n_ = int(len / sizeof(JournalEntry));
  for (int i = 0; i < n_; i++) {
    e_[i].name[sizeof(e_[i].name) - 1] = 0;
    e_[i].clock = e_[i].when();  // counted from an earlier start, so it means nothing now
  }
  return true;
}

}  // namespace mc
