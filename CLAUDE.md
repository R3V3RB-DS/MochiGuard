# MochiGuard

A blue-team WiFi and Bluetooth sentry for ESP32 CYD boards. What it does and its limits are in `README.md`.

Called MoonCake up to version 12. The name people see is only in `src/core/name.h`. The storage key, the
update mark (`kFirmwareStamp`) and the old card log keep the old name, so that settings, points and lists survive and version 12 accepts the update.

## Decided

- Always in sentry mode. The captive portal holds setup, scans, fox hunt, lists, log, settings, updates and reset. It
  opens by itself only for first setup. After that it opens from the double tap menu, and closes when the person is finished. A single tap on a home screen counter lists those devices, each of which can be hunted, and a tap on the hero opens the play room. A tap elsewhere does nothing. Only BOOT still offers the Launch portal button, for boards without touch. A double tap opens the on-screen menu: full sweep, nearby, tools (radar, channel map, Bluetooth mix, badges), heroes, play, learn, log, and Settings with portal, saved, update, rotate, grown-ups and power off. Threats take over the
  screen in red, also over the menu.
- Allow must stick and silences the device. Alerts have no Save button, because everything is logged. Instead the same
  harmless device stays quiet until it has been gone for a day (`AlertCenter::knownFor`).
- MochiGuard is a game that teaches children, but mostly a blue team defence device. Only extras (radar, hero tools, hair colours) may be
  locked. Never lock alerts, detection, fox hunts, lists, the log or lessons.
- A full sweep checks everything. It lowers the threat level only when nothing is unusual, no attack was
  seen during it and no alert is still open (`sweep::Result::clean`).
- Points come from finding and learning. Attacks earn none by themselves, so nobody gains by setting one off. The growing show waits a minute
  after an alert, and says what made the hero grow, so it never looks like a prize for an attack.
- The grown-ups' code is in `README.md` and `App::grownUps`. It is a light gate, separate from the portal password.
- The portal is only for people on MochiGuard's own hotspot. The one exception is the update page on the home WiFi: opened by hand on the board,
  needs the 8-digit code on the screen, closes after 10 minutes or 5 wrong codes, and can only install a MochiGuard file. It exists because Android's
  sign-in window can't pick files, and Android browsers use mobile data on a hotspot without internet.
- Power off saves, then shows "Safe to unplug" long enough to read, then sleeps.
- Must also be useful with no WiFi: no-WiFi mode keeps every detection that only needs listening.
- Must run on all CYD boards, with the board confirmed during setup. Confirmed so far: the 2.8" with USB-C and micro USB (marked ESP32-251110, screen ID
  `10 81 B3`, board `2432S028R3`, ST7789) and the 2.8" with one micro USB (marked ESP32-2432S028, board `2432S028R`, ILI9341). Guess ST7789 only
  when its ID is recognised. A wrong ILI9341 guess is still readable, a wrong ST7789 guess is a white screen.
- "Block" is defensive only. Never add deauth, jamming or any other transmission aimed at other people's devices.
- The characters are original anime-style heroes, each picked by the person and each with seven stages: Taro (storm knight, WiFi, blue and purple), Boba (bubble tea mage,
  Bluetooth), Mochi (fox ninja, tracking). Every hero has full detection and alerts from the start. The speciality only adds double points and an extra tool,
  and all skills end up equal. Another hero can join for each one who reaches 50 points (`Team::kJoinAt`). Points are kept for each hero. When all three are fully
  grown, at 300 points each, they fuse into Eclipse, the moon god, which is the end game.
  Taro was called Crumb up to version 11. His name is only in `kKnightName` (`src/core/team.h`), and his save is still called `crumb`.
- Playing: `src/core/game` is the mini game, `Team::play` hands out its points and those of treats from one saved budget (15, refilled 3 every 2 hours). Badges never
  reward attacks. Any alert interrupts the play room and the game, and the game waits for it. In the game, colour gives a threat away only for the first 8 points.
- No chat between boards: the program space is better spent on what is there.
- Clearing found devices only hides them until they are heard again (`around::clear`). It must never reset a detector, or a tracker could start over.
- The log can be cleared on the board (Clear, then a choice) and in the portal. Both use `App::clearLog`. Open alerts stay.
- One attack gives one alert: the same kind of attack from many addresses is put together (`AlertCenter`), and an open red alert is never pushed out by a lesser one.
- No human tracker for now. The ESP32 alone can only sense that something moved between it and the router, not who, where or how many. A radar sensor such as the HLK-LD2450 could.
- The flood alert must stay quick and must not count real gadgets that stay: see `ble_detect`. It was tried with a real test flood and caught it within seconds.
- The home screen gives the hero all the room that is left: small counters, and a strip at the bottom with nothing to press, for the double tap.
- Growth must not be farmable. Heroes must never hide or delay an alert. Something once unlocked never locks again, whoever is on guard.
- The look is a sleek dark theme: dark indigo cards with thin edges, a blue to violet line under headings, one gold button for the main action, teal icons, Fredoka for headings and Nunito for text. The portal matches the board.
- iPhones, iPads and Macs send the same Find My message as AirTags. Bits 4 and 5 of its status byte tell them apart. Never count them as trackers, but do name them. SquachWatch 1.56.0 counted them, which made it look better at finding AirTags.
- SquachWatch is GPL-3.0. Its ideas are used here, not its code. MochiGuard is MIT, so never copy GPL code into it.
- Tapping a listed device offers to remove it, with a confirmation. Log entries with a device behind them offer a fox hunt.

- Bluetooth keyboards: red when unknown, close and open to strangers (discoverable), or when made by Flipper at any distance. One calling its own computer is ignored. Told at the first message,
  because a paired attacker is quick. What it types can't be seen.
- Pairing mode is amber, because workplaces are full of it. Classic devices found by an inquiry are in pairing mode or always open. Those open in the first 150 seconds, televisions and
  printers are left out. Phones are included.
- The Hackers counter (`around::hackers`) takes gadgets near now that aren't allowed, and attackers of the last half hour (`AlertCenter::attackers`). Never count one twice, or an allowed device.
- Name a tool only when something on the air proves it. A Raspberry Pi is called that, never RaspyJack.
- Fake hotspots (`WifiDetector::judge`): a second router with the same name, or an office with many access points, must never set it off. Test both when changing it. Hobby chip means an Espressif or Raspberry Pi address.

## Status

- Version 17 is the finished version without a memory card. Version 16 caught a real Flipper Zero posing as a Bluetooth keyboard. Setup, the portal, no-WiFi mode, lists, log, fox hunt, full sweep, radar, grown-ups mode, heroes, the
  mini game and updating from an Android phone through the portal (mobile data off, `http://4.3.2.1` in a normal browser) were confirmed on real boards with earlier versions.
- About 50 KB of the 1.92 MB program slot is free. Working memory in the emulator, without Bluetooth: 85 KB free, 66 KB at the lowest. The portal's Settings page shows it for a real board.
  A memory card adds room for pictures and logs, not for program code.
- Never confirmed on a real board: speaker, memory card, updating over home WiFi, power off and wake, WiFi attack, port scan, tracker
  and skimmer alerts, and every board except the two above.
- ESP32-S3 boards are not supported. They need their own build.

## Making a release

1. Raise the number in `kFirmwareStamp` (`src/core/firmware_file.cpp`) and in the test that checks it.
2. Run `tools/embed_web.py --check`, `tools/test.sh` and `tools/preview.sh`, and look at the pictures sideways and upright.
3. Check that lists, settings and the heroes' progress from the last version still load.
4. Update `README.md`, `docs/screens.png`, `docs/heroes.png` and the Status part above.
5. Keep the `.elf` file of each release, to decode the code address on an "I restarted" screen.

Flashing the whole file at `0x0` erases the settings. Updating from the portal keeps them and takes the same file.

## Code layout (`firmware/`)

- `src/core/`: detection logic with no Arduino code, so `tools/test.sh` can test it. Add a test with every detector.
- `src/core/logbook`: details of saved devices. `src/core/journal`: the self-trimming event log, with one line for each device and one for each attack.
- `src/core/guide`: the lessons and quiz questions, in plain words for children. Say what an attack does, never how to do one.
- `art/characters.js`: the heroes as SVG. `tools/make_art.js` renders them into `src/art_data.h`, where hair and glow colours are left open so the board fills them in.
  All characters share one head position and one set of faces, so keep that when adding one.
- `src/hero_art`: unpacks and scales those pictures a row at a time, with a glow behind. Also makes the portal's pictures.
- `src/core/team`: heroes, points, skills, evolutions, fusing, moods and remarks (28 characters at most, to fit the upright screen).
- `src/type`: smooth letters, icons and rounded boxes. Always give the colour underneath: many boards can't read their screen back, so never use drawing that does.
- `src/ui`: every screen. It also builds on a computer for `tools/preview.sh`.
- `src/core/gadget`: says what a nameless device is. `src/core/maker_data.h` (made by `tools/make_makers.py`) takes 90 KB, so shorten that list first if space runs out.
- `src/core/crowd`: finds records that are the same thing, for counters and lists only. The detectors must keep working on the full records. Never merge anything `notable()`.
  Named devices count by name, but fixed addresses stay apart. Phones that can't be told apart share a row and are still counted one by one.
  Counters take what is close by (`Strength`: from -75 dBm, until it drops below -81), and the home screen shows the middle one of five values.
- `src/around`: what is near now, by type. How long something counts as near is in `near()` of `BleRecord` and `ApRecord`. The detectors remember for longer, so never shorten
  their memory to make a counter smaller.
- `src/sweep`: the full sweep, one step at a time from the main loop, so detection and alerts carry on during it.
- `src/main.cpp`: main loop, screens and button actions. Detectors run only here. WiFi, network and Bluetooth
  callbacks just queue records, so they must stay quick.
- `src/update.cpp`, `src/core/firmware_file`: updates from the portal. Two program slots of 1.9 MB each (`min_spiffs.csv`), and the
  chip goes back if the new one fails within 30 seconds.
- `src/sound.cpp`: speaker on pin 26. `src/card.cpp`: CSV log on the microSD card.
- `src/lan.cpp`: filter on incoming network packets. This is what blocking does.
- `src/boards.cpp`: board table and automatic detection.
- `src/bt.cpp`, `src/core/hci.cpp`: Bluetooth, spoken to directly over HCI. Do not bring back the Bluedroid or Arduino
  BLE libraries: with WiFi running they left 12 KB of memory and the portal crashed.
- `src/bootguard.cpp`: remembers which start stage crashed, shows it on screen, and leaves Bluetooth off if it was that. It also restarts a board whose main loop
  stands still for 3 minutes or whose memory stays below 9 KB for a minute. Call `bootguard::alive()` in anything that blocks for longer.
- `web/index.html`: the portal page. Run `tools/embed_web.py` after editing it. Its letters and icons are in `web/fonts.css`, made by `tools/make_webfont.py`, which lists the icons.

Updates keep saved data. Add settings only in a new block at the end of `Settings`, threats only at the end of `Threat`, and lessons
only at the end of `Topic` (32 at most). Do not change the size of what lists, logs or the team save (four parts: `crumb` and `guide` as older versions wrote them, `team`, and `nets` for the network badge).
The chip's fast memory (IRAM) has about 1 KB left: avoid `strftime` and similar, and check that the build still links.

The clone detector relies on `radio::channel()` being the router's channel, not the one being scanned. Mixing them up made version 7 report
the real router as a copy of itself.

Routers repeat a disconnect message up to a dozen times when the device has already left. `onDeauth` counts those once and skips encrypted ones. Without that,
no-WiFi mode can call an ordinary busy router an attack.

The clock wraps after weeks of running. Compare times with `due()` (`src/core/types.h`), not with a stored "until" and a plain subtraction, for anything that can stay set for days.

Small letters: `tools/make_type.py` keeps each letter inside its own width. Before that, a "t" painted over the edge of an "o" and made it look like a "c".

Names of networks and devices come from strangers. Clean them with `cleanText`, and only put them in the page as text.
Do not turn off WiFi modem sleep: the ESP32 crashes if it is off while Bluetooth is running.
