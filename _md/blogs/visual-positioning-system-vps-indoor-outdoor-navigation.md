# Visual Positioning System (VPS): How 3D Scanning Enables Indoor and Outdoor Navigation

> What a visual positioning system (VPS) is, why GPS fails indoors, and how a handheld LiDAR scan builds the 3D map that indoor and outdoor VPS needs.

Published: 2026-12-22  
Source: https://sentratech.in/blogs/visual-positioning-system-vps-indoor-outdoor-navigation.html

GPS gets you to the hospital gate. It cannot get you to the cardiology OPD on the third floor of Block C. A visual positioning system (VPS) can, but only if someone has first built an accurate 3D map of the place. This guide explains what VPS is, how it works, and why that map usually starts with a LiDAR scan.

Anyone who has looked for a ward in a large hospital, a gate in an airport or a platform in a metro interchange knows the problem. The phone's blue dot works well on the road outside and then drifts, freezes or disappears once you walk through the door. Signs help, but they are written for people who already know the building.

A visual positioning system (VPS) solves this by working out where the phone is from what its camera sees, not from satellites. It is the technology behind camera-based indoor navigation and AR wayfinding. But a VPS is only as good as the map it compares the camera view against, and for a real building that map has to be captured first. That is where [3D laser scanning](https://sentratech.in/article/3d-laser-scanning-lidar-infrastructure-digital-twins.html) comes in.

## What Is a Visual Positioning System (VPS)?

A visual positioning system estimates a device's position and the direction it is facing by matching live camera images against a pre-built 3D map of the place. Where GPS answers "roughly where am I on the map of the city?", VPS answers "exactly where am I standing in this corridor, and which way am I looking?"

Because it works from the visual features of the surroundings (walls, doorways, signs, columns, façades), VPS keeps working where satellite signals cannot reach: inside buildings, in basements, under canopies and between tall blocks. Outdoors it is used alongside GPS to give a more precise position and heading than GPS can manage on its own, which is how camera-based AR navigation in large map apps works.

## Why GPS Is Not Enough

- **No signal indoors.** Satellite signals are weak to begin with, and concrete slabs and walls block most of what remains. Inside a building, a phone falls back on Wi-Fi and cell estimates that are rarely good enough to pick the right corridor.

- **Errors near buildings.** Outdoors, signals reflect off façades before reaching the phone. Near tall blocks, the position can be off by several metres, enough to put you on the wrong side of a building or at the wrong entrance.

- **No floor level.** GPS gives no reliable floor. In a multi-storey hospital, knowing you are "in Block B" is not useful without knowing you are on the second floor.

- **No reliable heading.** When you are standing still, a phone's compass is easily disturbed by steel and electrical equipment. Turn-by-turn directions need to know which way you are facing.

## How VPS Works: Map, Match, Locate

#### 01. Build the reference map

The site is captured in 3D: geometry from LiDAR and images from cameras, tied together into one coordinate system. From this, the VPS platform builds its reference map, a database of visual features with known 3D positions.

#### 02. Match the live camera view

When a user opens the app, the phone's camera frames are analysed for the same kind of features. The system finds which features in the live image correspond to features in the map.

#### 03. Calculate position and heading

From those matches, the system calculates where the camera must be, and which way it is pointing, for the features to appear where they do. That position is placed on the navigation model of the building (floors, corridors, rooms, lifts and entrances), and the app draws the route from there.

**The key point:** steps 2 and 3 run on the phone in real time, but step 1 is fieldwork. If the reference map is incomplete, out of date or inaccurate, no amount of software fixes the position on the phone.

## VPS Compared with Other Indoor Positioning Methods

VPS is not the only way to position people indoors. The main options compare as follows:

Method | How it positions you | What it needs on site | Main limitation |

GPS / GNSS | Satellite signals | Nothing | Fails indoors; metre-level errors near buildings |

Wi-Fi positioning | Signal strength from access points | Existing Wi-Fi, plus a survey of signal strengths | Coarse; changes when access points are moved |

Bluetooth beacons | Distance to small radio transmitters | Beacons installed across the building, with batteries to maintain | Hardware to install, track and replace |

Visual positioning (VPS) | Camera view matched to a 3D map | An accurate 3D capture of the site; no installed hardware | Map must be re-captured when spaces change significantly |

The attraction of VPS for hospitals and other public buildings is that it needs nothing fixed to the walls. The investment goes into the capture and the map instead of into hardware that has to be maintained. Many projects combine methods, for example VPS for precise positioning and heading, with Wi-Fi or beacons as a fallback in spaces with few visual features.

## Indoor and Outdoor: One Continuous Map

Wayfinding fails most often at the transitions: from the road to the right gate, from the car park to the right entrance, from the entrance to the right lift core. A good VPS project treats the outdoor and indoor spaces as one map, not two.

- **Georeference the outdoor scan.** Outdoor areas such as access roads, drop-off points, parking and walkways between blocks are tied to real-world coordinates. That lets the app hand over smoothly from GPS on the approach to VPS near the building.

- **Scan through the entrances.** Each entrance is captured as one continuous path from outside to inside, so the indoor scan inherits the outdoor coordinates instead of floating on its own.

- **Connect the floors.** Stairs, ramps and lift lobbies are captured on every level they serve, so each floor sits correctly above the one below and routes between floors join up.

## Capturing the Data with Handheld LiDAR

Static terrestrial scanners produce excellent data, but setting up a tripod at hundreds of positions through corridors, wards and lift lobbies takes a long time in a building that never closes. Handheld SLAM LiDAR scanners capture while the operator walks, which suits long, connected indoor spaces. We compared the two approaches in our [handheld SLAM vs TLS study](https://sentratech.in/case-studies/handheld-slam-vs-tls-highway-bridge-surveys.html).

The [XGRIDS Lixel K2](https://sentratech.in/products/lixel-k2.html), for example, is a 1.2 kg handheld scanner that captures up to 200,000 points per second with LiDAR, visual and inertial SLAM, three cameras for colour and imagery, and an onboard RTK module for georeferencing outdoors. For a VPS project, that combination matters:

- **Geometry** from the LiDAR gives the true shape of corridors, rooms and outdoor spaces for the navigation model.

- **Imagery** from the cameras records the visual detail that positioning relies on.

- **RTK positioning** outdoors ties the capture to real-world coordinates without placing ground control points.

- **Walk-and-scan capture** lets one operator cover large connected areas with minimal disruption to people using the building.

The same scan also serves other uses: floor plans, [scan-to-BIM models](https://sentratech.in/blogs/scan-to-bim-handheld-lidar-workflow.html) and photoreal [Gaussian splat models](https://sentratech.in/blogs/future-digital-twins-mesh-point-cloud-gaussian-splatting.html) for facility management.

## Where VPS Navigation Is Used

- **Hospitals and medical campuses:** patients and visitors finding OPDs, labs, wards and pharmacies across several blocks.

- **Airports and metro stations:** gates, platforms, exits and interchanges, where time matters and signs are crowded.

- **Universities and corporate campuses:** buildings, rooms and parking across a large site.

- **Malls and exhibition centres:** stores, halls and stalls, with AR content placed in the right spot.

- **Industrial plants and facilities:** guiding maintenance teams to equipment, linked to an [asset register](https://sentratech.in/blogs/asset-monitoring-facility-management.html) or digital twin.

## Planning a VPS Scanning Project

- **Define the routes first.** List the destinations and the routes people actually take, including outdoor approaches, entrances, lifts and stairs. That decides what must be scanned.

- **Agree the deliverables with the VPS platform.** Confirm which data formats, imagery and coordinate system the navigation platform expects before anyone goes on site.

- **Plan around a live building.** Schedule busy areas for quieter hours, agree access to restricted zones, and follow the operator's rules for photographing people and sensitive spaces.

- **Capture the transitions properly.** Scan continuously through entrances and between floors so the indoor and outdoor data join up.

- **Check coverage before leaving.** Review the data on site for gaps, so missed corridors are re-scanned the same day rather than in a second mobilisation.

- **Plan for updates.** Renovations, new partitions and new signage change what the camera sees. Decide how changed areas will be re-captured.

## How Sentra Helps

Sentra is an official reseller of XGRIDS Lixel scanners in India, and we support VPS and wayfinding projects in three ways: scanner rental, scanning on site, and technical guidance on the data the VPS platform needs. For a hospital project in Kerala, we provided a Lixel K2 on rental, two days of scanning, and data support for indoor and outdoor navigation. The [hospital VPS scanning case study](https://sentratech.in/case-studies/hospital-lidar-scanning-vps-navigation-kerala.html) describes the project.

## Frequently Asked Questions

#### What does VPS stand for in navigation?

VPS stands for visual positioning system. It works out a device's position and heading by matching camera images against a pre-built 3D map of the place, so it works indoors and in dense areas where GPS is unreliable.

#### How is VPS different from GPS?

GPS uses satellite signals and needs a clear view of the sky, so it fails indoors and loses accuracy near tall buildings. VPS uses the camera and a 3D map of the surroundings, so it works inside buildings and can give the direction the user is facing as well as their position.

#### Does VPS need beacons or other hardware in the building?

No. VPS relies on the phone's camera and a 3D map captured in advance, so nothing has to be installed on walls or ceilings. Some projects add Wi-Fi or beacon positioning as a fallback for areas with few visual features.

#### Why is LiDAR scanning used to build a VPS map?

LiDAR captures the true geometry of a building quickly and accurately, and scanners with cameras capture the imagery alongside it. Together they give the VPS platform an accurate 3D reference, and outdoors the data can be tied to real-world coordinates using RTK.

#### How long does it take to scan a hospital for VPS?

It depends on the floor area, the number of blocks and floors, and how much of the outdoor campus must be covered. With a handheld SLAM scanner, a focused scope of key routes can often be captured in a few days, as on the two-day hospital project described in our case study.

#### Does the VPS map need to be updated?

Yes, when spaces change significantly. Renovations, new partitions, moved furniture and new signage change what the camera sees, so changed areas should be re-scanned and the map refreshed.

Related service [Digital Engineering & Documentation ](https://sentratech.in/solutions/digital-engineering-and-documentation.html)

- [Digital Twin for Predictive Maintenance: How It Works, Benefits, Architecture & Implementation](https://sentratech.in/article/digital-twin-predictive-maintenance-sentra.html)

- [The Infrastructure That Thinks: How AI, IoT and BIM Give a Digital Twin a Brain of Its Own](https://sentratech.in/article/ai-iot-bim-digital-twin-predictive-maintenance.html)

- [Digital Twin in Construction: Building Intelligence from Pre-Construction to Post-Construction](https://sentratech.in/article/digital-twin-in-construction-pre-to-post-construction.html)

[Request a monitoring assessment for your asset](https://sentratech.in/monitoring-assessment.html?source=visual-positioning-system-vps-indoor-outdoor-navigation)

## Planning Indoor or Outdoor Navigation?

Tell us about your site, the routes you want to cover and the navigation platform you are using. We can supply the scanner, scan the site, or both, and help you shape the data your VPS needs.

[Talk to Our Scanning Team ](https://sentratech.in/contact.html?enquiry=1&amp;source=visual-positioning-system-vps-indoor-outdoor-navigation)
