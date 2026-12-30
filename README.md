# MochiGuard

A WiFi and Bluetooth sentry for ESP32 "Cheap Yellow Display" (CYD) boards. It joins your WiFi, watches for
attacks all the time, and turns the screen red when it finds one. Tap a number on the
home screen to see those devices and hunt them, tap your hero to play, or double tap for the menu, which also opens the portal on your phone.

![MochiGuard's screens](docs/screens.png)

![Taro, Mochi, Boba and Eclipse](docs/heroes.png)

> **Early version.** Used on real 2.8" boards so far: setup, the portal, no-WiFi mode, menu, lists, log, screen rotation, fox hunt, full sweep, radar,
> grown-ups mode, updating from a phone through the portal, playing with your hero, the mini game, badges, and the Flipper Zero, Bluetooth flood and Bluetooth keyboard alerts.
> Only tested on a computer: updating over home WiFi, sound, the memory card, and the WiFi attack on your own network, port scan, tracker and skimmer alerts.

## Put it on your board

1. Download `mochiguard-cyd.bin` from the [latest release](https://github.com/R3V3RB-DS/MochiGuard/releases/latest) (or build it, see below).
2. Plug the board into a computer with a USB **data** cable. If one USB socket is not recognised, try the other.
3. In Chrome or Edge, open <https://espressif.github.io/esptool-js/>, set the baud rate to 460800, press
   **Connect** and pick the board. If it will not connect, hold BOOT while you press **Connect**.
4. Set the flash address to `0x0`, choose the file and press **Program**.
5. Press the RST button. Flashing this way erases MochiGuard's settings.

> **White screen after the first flash?** Some CYD boards do this, and nothing is broken. MochiGuard just doesn't know your screen type yet.
> On your phone, join its WiFi, go through [setup](#set-it-up) and choose your board there. The page works even while the screen is white.

### Install a newer version without a computer

From version 9 on, MochiGuard can be updated over your home WiFi, from any phone or computer:

1. On your phone, stay on your home WiFi and download the new `mochiguard-cyd.bin`.
2. On MochiGuard, double tap the screen, then press **Settings, Update**.
3. Scan the picture with your phone's camera, or type the address on the screen into your browser.
4. Choose the file and press **Update**. The code is filled in if you scanned the picture.

Settings, lists and points are kept, also when you come from version 12 or older, when this was still called MoonCake. If the new version crashes or loses power in its first 30 seconds, the board goes back to the old one.
The page closes after 10 minutes or 5 wrong codes, and can only install MochiGuard files. It isn't encrypted, so only use it on a WiFi you trust.

With no home WiFi, or on versions 4 to 8, use the portal: **Settings, Update MochiGuard**. On Android, the sign-in window can't open files, and
browsers use mobile data because MochiGuard's WiFi has no internet. So switch off mobile data, stay on MochiGuard's WiFi, and open `http://4.3.2.1` in
your normal browser.

## Set it up

1. On your phone, join the WiFi called `MochiGuard-` plus four characters. The password is `mochiguard`.
2. A page opens by itself. If not, go to `http://4.3.2.1`.
3. If the screen is plain white, or the picture is garbled, mirrored or dark, press BOOT. MochiGuard restarts and tries the next kind of
   screen. You can also fix it on the page: say whether the screen looks right. If it does not, choose your board, the direction and any colour fixes. The page
   works even when the screen is blank or garbled.
4. Choose a MochiGuard password and the WiFi to protect, or pick **No WiFi, just listen**. The portal then closes.

For the next 10 minutes MochiGuard learns which devices and access points belong to you. After setup, the hotspot
password is different every time and is shown on the screen, with a QR code to scan.

- **Tap a number** on the home screen (hackers, trackers, cameras, on WiFi, Bluetooth, networks) to see those devices. Tap one to fox hunt it, allow it or learn about it.
- **Tap your hero** to play with them. See [Heroes](#heroes).
- **Double tap** for the menu, then press **Settings, Portal** to change anything on your phone. On a board without touch, press BOOT twice. The portal closes when
  you press Done, when your phone leaves its WiFi, or after 5 quiet minutes.
- **The menu** has full sweep, nearby, tools, heroes, play, learn and log. **Settings** has the portal, saved devices, update, rotate the screen, grown-ups and power off. It stays on guard while the menu is open.
- **Hold BOOT for 8 seconds** to erase everything, for example if you forget the password.

## No WiFi? It still works

Choose **No WiFi, just listen** during setup, or later in Settings. MochiGuard then walks through all 2.4 GHz channels and
still alerts on WiFi attacks, trap hotspots, attack tools, trackers, skimmers, Flipper Zeros, Bluetooth floods, camera
hotspots, Flock gear and camera glasses. You can also name a WiFi to watch over from outside, without its password: it
learns that network's access points for 10 minutes, then warns about fake copies and forged disconnects.

Switched off in this mode, because they need a network: port scans, network sweeps, router impostors, rogue DHCP, DHCP
starvation, name poisoning, new devices and video port checks. After losing power the date is unknown until a phone opens the portal, which
also fills in the times of events since that start.

## How it listens

- **On your WiFi** it listens on your router's channel, and checks all the others for about 2 seconds once a minute.
- **In no-WiFi mode** it spends about a third of a second on each of 13 channels, so a full round takes about 5 seconds. Where it
  hears an attack it stays for 3 seconds.
- **Bluetooth** low energy listens for 45 ms in every 100 ms, and it looks for classic Bluetooth devices every 45 seconds.
- The menu pauses nothing. The portal keeps WiFi on one channel until it closes. Installing an update pauses everything.

## Sound, quiet hours and the memory card

- **Alarm:** plug a small speaker into the SPEAK socket. It sounds for red alerts, or for every alert, and repeats for up to
  5 minutes. In a fox hunt it ticks faster as you get closer.
- **Quiet hours** silence it and dim the screen between two times. A red alert still lights up the screen.
- **microSD card (FAT32):** if one is in, every event also goes into `mochiguard-log.csv`, about 10,000 events per file with one
  older file kept. Download it from the Log page. MochiGuard never formats a card.
- The 2.2" boards have neither, because their screen uses those pins.

The home screen shows a **threat level** for the last half hour: Low, Raised (an amber alert), High (a red one) or Attack
(a red alert nobody has answered).

## Full sweep

**Full sweep** is the first button in the menu, and the first tab under Scan in the portal. In about 40 seconds it checks every WiFi
channel, then Bluetooth, then the devices on your home network if MochiGuard has joined it. At the end it lists trackers away from their owner,
cameras, Flipper Zeros, skimmer parts, suspicious gadgets, attacks and your router's settings, with anything found at the top. Tap a line to see the devices.
Devices you allowed don't count.

If nothing is unusual and no alert is waiting for an answer, the threat level goes back to Low. A new threat raises it again. Alerts still come
up during a sweep. "All clear" means nothing MochiGuard can hear: see [what it cannot do](#what-it-cannot-do).

## Nearby

**Hackers** on the home screen counts everything to do with hacking: Flipper Zeros, attack tools, unknown keyboards, fake hotspots and skimmer parts that are near now, plus whoever attacked in the last
half hour. Each counts once, and devices you allowed don't count. Forged WiFi attacks and floods hide their sender, so each kind counts as one. The number is a clue: owning a gadget is not a crime. Tap it for the list, to hunt a device or learn about an attack.

The home screen counts each thing once, and only what is close by:

- **Networks** go by name. One network on six access points is one network, and its row says how many access points it has.
- **Bluetooth devices with a name** go by that name, also when they change their address. Two with the same name and each a fixed address count as two.
- **Nameless ones**, mostly phones, swap their address every quarter of an hour or so. MochiGuard lets go of the old address when the new one turns up.
  Those with the same description share a row, such as "Android phone, 4". Tap it to see each one.
- **Far** devices are in the lists, below the close ones, but not in the counters. Trackers, cameras, Flipper Zeros and skimmer parts always count, however far away.

What it can't do: a phone may send from two or three made-up addresses at once, and nothing in the air says that they belong together. So the number of phones can still be a little high.

**Nearby** in the menu lists what MochiGuard can hear near you now: trackers, cameras, Flipper Zeros, skimmer parts, suspicious
gadgets, other Bluetooth devices, networks and the devices on your WiFi. Trackers show here at once, with how long they have been near, before the 10 minutes that
set off an alert. Tap a line to hunt it, allow it or learn about it. **Tools, Radar** shows the same things as dots: nearer the middle is a stronger signal. MochiGuard can't tell where a signal comes from, so only the distance means anything. A hollow dot is a tracker with its owner. Tap a dot to see that device and hunt it. Police body cameras (Axon) and DJI gear are listed as possible cameras
and never alert.

### How devices get their name

Many devices keep their name to themselves. MochiGuard then says what they are, as far as their signal tells: "AirTag", "iPhone, iPad or Mac", "Bose headphones" or "Samsung device".
For 12 seconds in every minute, and while you look for something, it also asks Bluetooth devices for their name, as phones do. It asks devices on your WiFi for their name too.
What says nothing at all is an "Unnamed device".

**An iPhone is not an AirTag.** iPhones, iPads and Macs send the same kind of Find My message as AirTags, with a mark that says what they are. MochiGuard reads that mark, so they are
listed under Bluetooth as "iPhone, iPad or Mac" and don't count as trackers. You can still hunt them. An AirTag says whether its owner is near, and MochiGuard shows that too.

### Fox hunt

Any device in a list can be hunted, from the start. A device on your WiFi is asked to answer twice a second, so that there is something to follow. That only works while MochiGuard is on
that WiFi, and not for devices that use 5 GHz.

## Saved devices, the log and power off

- **Allow** marks a device as safe. It stops alerting, also after a restart. A Flipper Zero is remembered by its name as
  well as its address, so a stranger's Flipper with the same name is silenced too.
- **Everything found is logged by itself,** so alerts have no Save button. MochiGuard points out the same harmless device again only
  after it has been gone for a day. A device in pairing mode or an unknown keyboard is pointed out again after 10 minutes. Trackers, skimmers and hacking gadgets are pointed out again after 6 hours. Attacks always alert.
- **A device has one line in the log.** When it comes back, that line moves to the top with the time it was last heard and how often it came, such as x3. Every attack keeps its own line.
- **Clear** on the Log page asks what to clear. **Log only** starts a fresh log. **Log and devices** also sets the counters on the home screen to zero, and they fill up again
  with what is really near you. Saved, allowed and blocked devices, points and badges stay, and MochiGuard stays on guard. A memory card keeps its own copy of the log.
- **One attack, one alert:** when many devices set off the same kind of alert at once, MochiGuard puts them together instead of asking about each one.
- **Tell me when it returns** (portal, Scan) watches for one device and keeps its visits, for up to 32 devices. Devices saved in
  older versions are still there.
- **Mute** hides that kind of threat altogether, whoever it comes from. Turn it back on in Settings.
- **Remove:** tap a device under **Settings, Saved**, or on the Lists page, and confirm. MochiGuard may alert about it again.
- **The log** keeps the newest 60 events and deletes older ones itself. Tap an event, on the board or on the Log page, to fox hunt
  the device behind it. MochiGuard says so if it can't hear it now: it may be out of range, or have changed its address.
- **Power off** saves everything, says "Safe to unplug", then sleeps. The board cannot cut its own power, so unplug it
  or switch it off to turn it off fully. Press BOOT or RST to wake it if it is still plugged in.

## Learn

**Learn** in the menu, **Learn** on an alert, and the Heroes page of the portal explain 28 attacks and devices in plain words: what it is,
how it works, why it matters and how to stay safe. Each ends with one quiz question. All of it can be read from the start.

## Heroes

Pick a hero to stand guard with you. **Each one detects every attack and gives every alert from the first minute.** A hero is ahead in one skill,
earns double points for it, and starts with its tool. The others get that tool as they grow, and fully grown heroes are equal in everything.

| Hero | Best at | Own tool |
|---|---|---|
| **Taro**, the storm knight | WiFi | **Channel map:** how crowded each WiFi channel is, and whether your router would do better on another |
| **Boba**, the bubble tea mage | Bluetooth | **Bluetooth mix:** what is close, what has stayed over 30 minutes, and what hides its name |
| **Mochi**, the fox ninja | Tracking | **Hunt trail:** the signal over the last minute of a fox hunt, and a rough distance |

| Points | Stage | Unlocks |
|---|---|---|
| 0 | Baby | Alerts, sweep, Nearby, fox hunt, lessons, lists and the log. These are never locked |
| 12 | Toddler | Radar |
| 35 | Kid | A new look |
| 50 | | Room for a new hero |
| 80 | First evolution | All three hero tools |
| 130 | Master | Hair colours |
| 200 | Super | Pick Solar, Storm or Nova |
| 300 | Eternal | Fully grown |

**The team.** Once your hero has 50 points, a second one can join. Get that one to 50 as well, and the third can too. Change who is on guard under **Heroes** in the menu or the portal. Everyone keeps their own
points, and nothing you unlocked locks again.

**The ending.** When all three are fully grown, they can fuse into **Eclipse**, the moon god. Eclipse keeps gaining levels, and the other three stay in the team.

### Play with your hero

Tap your hero on the home screen, or press **Play** in the menu. Tap them for a chat or a safety tip, give them a treat, or high five them. **Play game** starts a one minute game:
things pop up in nine boxes, and you tap the threats and leave their harmless look-alikes alone, such as **Fake WiFi** and **Home WiFi**. Three mistakes end it early.

MochiGuard keeps watching all the time. A real alert covers the game at once, and the game carries on where it was afterwards.

**Tools, Badges** shows 12 badges to earn by finding, learning and playing. None is for being attacked.

### How points work

- Playing earns up to 5 points a game, and a treat 1. Together they stop at 15, then 3 more become available every 2 hours. You can keep playing without points.
- A new quiz answer earns 5 points, once for each hero. Practising an old one earns 2, up to 5 times before it needs to rest.
- The first thing of its kind earns 3, each new device 1 to 5, and every hour on guard 1.
- Attacks earn nothing by themselves, only for answering their question, so there is no reason to set one off. The same device does
  not count twice, and each kind has a limit that refills slowly.
- **A tracker alert can always be hunted,** however young the hero is.
- Coming from version 11 or older? Crumb is now called Taro and keeps all his points. From version 9 or older, MochiGuard also asks you to pick a hero, and that hero gets all the points you had.
- Heroes survive restarts and updates from the portal, but not flashing from a computer or an erase. They never cover or delay an alert.

### Grown-ups: unlock everything

In the portal, open **Heroes** or **Settings**, then **Grown-ups**, and type this code. On the board, **Menu, Settings, Grown-ups** takes you to the portal.

```
MIDNIGHT-SNACK
```

Every feature opens at once, and all three heroes can join. Heroes still grow as before, and only fully grown ones can fuse. This only keeps small children out, it is not a password.

## What it watches for

| Threat | How it is spotted | What Block or Defend does |
|---|---|---|
| WiFi deauth | A burst of forged disconnect messages | Rejoins using protected frames if the router offers them, and sticks to the real router |
| Fake copy of your WiFi, cloned router | Your WiFi name or router address where it should not be | Never joins it |
| WiFi password theft attempt | A fake copy of your WiFi while devices are being knocked off the real one | Never joins it, and rejoins the real one |
| Trap hotspots, fake network floods, router floods | Patterns in WiFi traffic | Warning only |
| Fake hotspots (evil portals, copies of anyone's network) | An open copy of a network that has a password, or a hobby chip that copies a network or calls itself free WiFi | Never joins it |
| Forged channel changes and "be silent" messages | A network that keeps saying it moves but never does | As for a deauth |
| Unknown Bluetooth keyboards (BadUSB over Bluetooth) | A keyboard close by that lets strangers pair, or a Flipper Zero posing as one at any distance | Fox hunt to find it |
| Devices in pairing mode, phones included | They answer when MochiGuard asks who is open for pairing, or say so themselves | Fox hunt to find it |
| Port scan, network sweep | A device trying many ports on MochiGuard, or looking up many devices | Ignores everything that device sends to MochiGuard |
| Router impostor (ARP spoofing), rogue DHCP | A device claiming the router's address, or handing out network settings | Impostor messages are always ignored |
| DHCP starvation | One burst of many invented devices asking for addresses | Warning only |
| Name poisoning (Responder and similar) | MochiGuard asks for a made-up name every 3 minutes. Only an attacker answers | Ignores that device |
| Hacking tools | See [which tools it knows](#which-tools-it-knows) | Warning only |
| New device on your WiFi | Not seen during learning | Ignores it |
| Cameras | Camera maker, camera hotspot name, or open video port | Ignores it, if it is on your WiFi |
| Flock cameras | Flock's own WiFi address range, and WiFi or Bluetooth names they are known to use | Warning only |
| Camera glasses (Meta, Snap, Vuzix), GoPro and Insta360 cameras, Arlo, Hikvision, Yi, Axis and Verkada cameras | Bluetooth maker code or service | Fox hunt to find it |
| AirTags, Find My tags, SmartTags, Tile, Chipolo, Pebblebee, Google tags | Stays near for 10 minutes and, when the tag says so, is away from its owner. A tag that changes its address keeps its time | Fox hunt to find it |
| Card skimmers | Names of the Bluetooth modules commonly used in them | Fox hunt to find it |
| Bluetooth pop-up and name floods, Flipper Zero | Many addresses that come and go within seconds, one device posing as many gadgets, and known names. Real gadgets that stay don't count | Warning only |

### Which tools it knows

A tool that only listens, or that has been renamed and does nothing, can't be told apart from an ordinary gadget. When it attacks, the attack gives it away.

| Tool | The tool itself | Its attacks |
|---|---|---|
| Flipper Zero | Yes, while its Bluetooth is on, or when it poses as a keyboard | Bluetooth floods, Bluetooth keyboard. With a WiFi board: see Marauder |
| ESP32 Marauder | Only its update hotspot and its sign-in page under the standard name "PORTAL" | Deauth, fake networks, evil portal, channel change |
| Pwnagotchi | Yes, it introduces itself over WiFi, unless its owner turned that off | Deauth |
| Porkchop (M5 Cardputer) | Yes, when it sends its own beacons. Not in its listening modes | Deauth |
| Evil-Cardputer, Evil-M5 | Only with a hotspot name that starts with Evil-M5 or Evil-Cardputer | Trap hotspot, evil portal, evil twin, name floods, Bluetooth keyboard, DHCP attacks on your WiFi |
| Bruce, GhostESP, NEMO | Only their standard hotspots | Deauth, fake networks, evil portal, Bluetooth floods |
| WiFi Pineapple | Its maker address or setup hotspot | Deauth, trap hotspot, evil twin |
| RaspyJack and other Raspberry Pi tools | No. A keyboard on a Raspberry Pi is called that, but not which tool runs on it | Deauth, fake networks, evil portal, Bluetooth floods, Bluetooth keyboard, and on your WiFi: network sweep, router impostor, name poisoning |
| ESP8266 Deauther, O.MG cable | Only their standard hotspots | Deauth, fake networks |

## What it cannot do

- **It cannot see what a Bluetooth keyboard types,** or attacks on a connection that already exists. It sees the keyboard offering itself, before it connects.
  Some attacks, such as BlueDucky (CVE-2023-45866), connect straight to a phone or computer without ever showing up. Updates fix those, so keep devices up to date and Bluetooth off when you don't need it.
  A Flipper Zero on a USB cable makes no radio signal, so that is invisible too.
- **A fake hotspot with a password** under someone else's network name looks like a second access point. Only copies of your own WiFi are always reported.
- **Televisions, printers and whatever was already open for pairing when it started** don't set off the pairing alert.

- **It cannot stop a deauth attack, or throw a device off your WiFi.** Only the router can. MochiGuard never transmits
  attacks or jamming, which is illegal in the UK and many other places. The **WiFi check-up** page says which router
  settings to change. WPA3 or Protected Management Frames is the real defence against deauth.
- **It only sees port scans aimed at itself,** and sweeps that ask the whole network. The router does not pass on
  traffic between two other devices.
- **It only hears 2.4 GHz WiFi and Bluetooth.** 5 and 6 GHz attacks, GPS trackers that use the phone network, wired
  cameras, cameras that record to a card, and skimmers without Bluetooth are invisible to it.
- **It cannot find listening devices.** A bug that uses WiFi or Bluetooth may show up as an unknown device, but nothing
  marks it as a microphone. It also cannot tell whether a camera or a pair of glasses is recording.
- **It misses some Flock cameras.** Many use address ranges shared with ordinary gadgets, which would cause false alarms.
- **It cannot see people.** WiFi signals can hint that something moved, but not who, where or how many. That would need an extra radar sensor.
- **It has one radio.** While on your WiFi it stays on that channel and checks the others about once a minute, and it
  shares time with Bluetooth, so a very short attack can be missed.
- **Addresses can change.** Phones and some tags change their Bluetooth address, so a listed one can come back as new.
- **It can lose Bluetooth.** If Bluetooth crashes the board, MochiGuard restarts without it and says so. Unplug the board to
  try again.
- Matches are clues, not proof. A "possible skimmer" may be someone's hobby project.
- It asks `pool.ntp.org` for the time once online, so the log can show dates.
- Your WiFi password is stored unencrypted on the board, so erase MochiGuard before giving it away.

## Boards

One file runs on all of these. MochiGuard reads the screen and touch chips to guess the board, and setup lets you correct it.

- 2.2": ESP32-2432S022C and N
- 2.4": ESP32-2432S024R, C and N
- 2.8": ESP32-2432S028R (one USB port, and both versions with two), Guition JC2432W328C
- 3.2": ESP32-2432S032R, C and N
- 3.5": ESP32-3248S035R and C

Not supported yet: the ESP32-S3 boards (most 4.3" and larger, and some small ones). They need a separate build, and
that chip has no classic Bluetooth, so it cannot spot most skimmer modules.

## Build it yourself

Install [PlatformIO](https://platformio.org), then in `firmware/` run `pio run -t upload`.

| Command | What it does |
|---|---|
| `tools/test.sh` | Tests the detection code on your computer |
| `tools/embed_web.py` | Packs `web/index.html` into the firmware. Run it after changing the page |
| `tools/make_art.js` | Turns the heroes in `art/characters.js` into `src/art_data.h` |
| `tools/make_poster.js` | Draws `docs/heroes.png` |
| `tools/make_type.py`, `tools/make_webfont.py` | Rebuild the letters and icons for the screen and the web page |
| `tools/preview.sh` | Draws the screens to PNG files |
| `tools/make_makers.py` | Rebuilds the list of who made a device |
| `tools/make_camera_ouis.py` | Rebuilds the list of camera makers |

## Credits

Screen driver: [LovyanGFX](https://github.com/lovyan03/LovyanGFX). Pin details:
[platformio-espressif32-sunton](https://github.com/rzeldent/platformio-espressif32-sunton). Letters: [Nunito](https://github.com/googlefonts/nunito) and
[Fredoka](https://fonts.google.com/specimen/Fredoka), both under the SIL Open Font License. Icons: [Lucide](https://lucide.dev), ISC License.
Maker names: [bluetooth-numbers](https://github.com/koenvervloesem/bluetooth-numbers), MIT License, and [oui-data](https://github.com/silverwind/oui-data), BSD 2-Clause License.
Ideas for finding tags that change address, for naming devices and for sharing the radio came from [SquachWatch](https://github.com/skizzophrenic/SquachWatch-CYD). Its code is GPL-3.0 and none of it is copied here.
Taro, Mochi, Boba and Eclipse are original characters drawn for this project.

## Licence

MochiGuard is free to use, change and share under the [MIT License](LICENSE). The parts made by others keep their own licences: see [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
