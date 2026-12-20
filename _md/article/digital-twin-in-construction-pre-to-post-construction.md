# Digital Twin in Construction: Building Intelligence from Pre-Construction to Post-Construction

> How a digital twin in construction carries building intelligence from pre-construction surveys and monitoring to handover, SHM and facility management.

Published: 2026-12-20  
Source: https://sentratech.in/article/digital-twin-in-construction-pre-to-post-construction.html

Most of what a project learns about a building is lost at handover. A digital twin in construction keeps it: one live, located record that starts with the pre-construction survey, follows the works through monitoring and quality checks, and becomes the model the owner uses to run, monitor and maintain the building. This article walks through each stage and what Sentra provides at each one.

A building collects an enormous amount of information on its way from empty plot to occupied asset: site surveys, soil reports, design models, inspection records, test results, change orders, commissioning sheets, warranties. Most of it is lost at the first handover. The designer's model stops matching what was built, the contractor's monitoring data ends with the contract, and the facility manager starts with a cabinet of PDFs. A digital twin in construction is how you stop that loss. It keeps one live, located record of the asset from the pre-construction survey to the day it is maintained, monitored and eventually retrofitted. That continuous record is what we mean by building intelligence.

## What "Building Intelligence" Means, and Why It Usually Gets Lost

Building intelligence is not a smart thermostat or a dashboard in the lobby. It is the ability to answer practical questions about a structure quickly and with evidence: Where exactly is that crack, and was it there before piling started? Is the tower settling as predicted? Which pump in the basement keeps failing, and when was it last serviced? Did the slab get the concrete it was designed for?

Every one of those answers depends on data that was created at a different stage of the project, usually by a different company, in a different format. The chain breaks at each handover:

- **Survey to design.** Site and neighbour condition is recorded as photos and notes that never reach the model.

- **Design to construction.** The BIM model shows design intent. Site changes, deviations and concealed services are not fed back.

- **Construction to handover.** Monitoring of excavations and neighbouring buildings is switched off with the contractor's contract, and the data stays on their server.

- **Handover to operations.** The owner receives documents, not a usable model, and the facility team rebuilds an asset register from scratch.

The cost of these breaks shows up as disputes, rework and blind spots. The McKinsey Global Institute's 2017 report _Reinventing Construction_ found that large projects typically take 20 percent longer than scheduled and run up to 80 percent over budget. Poor information is not the only cause, but it makes every other cause harder to see and settle.

## What a Digital Twin in Construction Actually Is

The terms get used loosely, so it helps to separate them:

Term | What it is | What it cannot do alone |

3D model or point cloud | Accurate geometry of what exists, often from a laser scan or drone survey | Knows shape, not what each element is or how it is behaving |

BIM model | Geometry plus information: element types, materials, systems, relationships | Shows design or as-built intent, but not live condition |

Digital twin | A BIM or 3D model linked to live and periodic data from the real asset, updated through its life | Only as good as the data feeding it and the people using it |

In construction, the twin starts earlier and changes faster than in operations. It begins as a survey of the site and its neighbours, becomes a record of progress and risk while the works go on, turns into a verified as-built model at handover, and then carries monitoring and maintenance data for decades. Our page on the [structural health monitoring digital twin](https://sentratech.in/technology/structural-health-monitoring-digital-twin.html) explains how sensor channels bind to individual structural members.

## The Lifecycle at a Glance

Here is how the twin grows across four stages, and what Sentra contributes at each one:

Stage | The question | What we capture | What the twin holds afterwards |

Pre-construction | What is here now, and what could we damage? | LiDAR and drone survey, scan-to-BIM of existing structures, condition survey of neighbours, NDT, baseline monitoring | A located, dated baseline of the site and every sensitive structure around it |

Construction | Are the works safe, on plan and built as designed? | Vibration, settlement, tilt and groundwater monitoring, scan-vs-BIM progress checks, capture before concealment, concrete NDT | A time-stamped record of what happened, where, and how the ground and neighbours responded |

Handover | What exactly did we build, and how is it behaving on day one? | As-built verification, asset register, O&M information, sensor baselines | A usable model with one identity per asset and a structural "birth certificate" |

Post-construction | Is it healthy, and what needs attention next? | Continuous structural health monitoring, facility and asset data, periodic audits | A live record that supports maintenance, audits, insurance and future retrofit |

## Stage 1: Pre-Construction, Know the Site and the Neighbours

Pre-construction is the cheapest time to collect data and the most expensive time to have skipped it. Once excavation starts, nobody can go back and record what the building next door looked like the week before.

#### Reality capture of the site and its surroundings

Handheld SLAM laser scanners such as the [XGRIDS Lixel L2 Pro](https://sentratech.in/products/lixel-l2-pro.html), combined with drone photogrammetry, capture the plot, access roads, utilities and adjacent structures in hours rather than days. The point cloud becomes the spatial base of the twin. Where existing structures will be retained, extended or retrofitted, it is converted into a parametric model through a [scan-to-BIM workflow](https://sentratech.in/blogs/scan-to-bim-handheld-lidar-workflow.html).

#### Pre-construction condition survey of neighbouring buildings

A pre-construction (or dilapidation) survey records existing cracks, tilt, dampness and damage in every building within the zone of influence. In a twin, each defect is photographed, measured and pinned to its exact location on the model, not filed as a loose photo. If a neighbour later claims new damage, the question "was it there before?" has a located, dated answer.

#### Testing existing structures

If an existing building is being extended, converted or strengthened, its real material condition matters more than its drawings. [Non-destructive testing](https://sentratech.in/solutions/advanced-non-destructive-testing-ndt.html) such as rebound hammer, ultrasonic pulse velocity, cover meter and half-cell surveys establishes concrete quality, reinforcement cover and corrosion risk. Our guide to [non-destructive testing of concrete](https://sentratech.in/blogs/non-destructive-testing-of-concrete-rebound-hammer-upv.html) explains what each test tells you.

#### Baseline monitoring and a monitoring plan

Sensors installed a few weeks before works begin record normal behaviour: ambient vibration from traffic, seasonal groundwater levels from [piezometers](https://sentratech.in/blogs/what-is-a-piezometer-types-working-principle.html), and the existing tilt of nearby buildings. Without that baseline, every later reading is ambiguous. The same stage is when the monitoring plan is agreed: which parameters, which limits, and who responds at Green, Amber and Red. Sensors that need to sit inside the structure, such as embedded strain gauges in transfer slabs or raft foundations, are designed into the BIM model now, with cable routes, so they are not an afterthought.

## Stage 2: During Construction, Watch the Works and the Ground

Construction is when the structure and its surroundings change fastest, and when risk is highest. The twin's job here is to show, in near real time, whether the works are behaving as the design assumed.

#### Geotechnical and excavation monitoring

Deep basements and retaining walls are watched with [inclinometers](https://sentratech.in/blogs/what-is-an-inclinometer-digital-tiltmeter-guide.html), piezometers and settlement points. Readings are tied to the wall panel or strut they belong to, so an Amber alert opens on the right element with its design limit beside it. Our [geotechnical and foundation monitoring](https://sentratech.in/solutions/geotechnical-and-foundation-monitoring.html) service covers this layer.

#### Vibration, settlement and tilt of adjacent structures

Piling, demolition, compaction and tunnelling send vibration into neighbouring buildings. Wireless vibration monitors record peak particle velocity (PPV) and frequency against project limits, and [tiltmeters](https://sentratech.in/blogs/tiltmeters-high-rise-building-monitoring.html) and crack meters show whether a neighbour is responding. See [construction vibration monitoring](https://sentratech.in/solutions/construction-vibration-monitoring.html) and our article on [tunnelling vibration and settlement monitoring](https://sentratech.in/article/tunnelling-vibration-settlement-monitoring.html) for how limits and alerts are set. Because the data lives in the twin rather than in a logger's memory card, the contractor can adjust methods the same day instead of after a complaint.

#### Progress and quality, checked against the model

Periodic scans compared with the BIM model show what has been built, where it deviates from design and by how much. This scan-vs-BIM check catches a misplaced column, an out-of-tolerance slab or a clashing duct while it can still be fixed cheaply.

#### Capture before concealment

Once ceilings close and floors are screeded, services and reinforcement disappear for the life of the building. A quick scan before each concealment stage records exactly where conduits, pipes and embedded items sit. Years later, a maintenance team can see behind the ceiling without opening it.

#### Materials evidence

When cube results are low or a pour is in doubt, in-situ NDT on the actual member, supported by cores where needed, gives the evidence to accept, strengthen or replace. Those results are pinned to the member in the twin rather than buried in a site file.

At city scale the same idea holds. In the [Amaravati capital city digital twin](https://sentratech.in/case-studies/amaravati-capital-city-digital-twin.html), Clove Technologies (the company behind Sentra) placed BIM models, construction progress, drone and CCTV video and IoT feeds on one georeferenced base, so the question "is that building on schedule, and is it the one in the funding report?" is answered from one place.

## Stage 3: Handover, Deliver a Model Someone Can Use

Handover is where most building intelligence is lost, and where a twin earns its keep. A good handover delivers:

- **A verified as-built model.** Geometry checked against a final scan, not a design model with a new title block.

- **One identity per asset.** Every pump, lift, panel, bearing and sensor has the same ID in the model, the asset register and the maintenance system.

- **Structured O&M information.** Manuals, warranties, test certificates and commissioning records linked to the assets they describe, organised to [ISO 19650-aligned information management](https://sentratech.in/solutions/digital-engineering-and-documentation.html).

- **A structural birth certificate.** Baseline readings from every permanent sensor, and the as-built natural frequency, tilt and level of the structure. Every future reading is compared with this.

- **Clear data ownership.** The owner should hold the monitoring data and the model in an exportable form. Our article on [who owns building health data](https://sentratech.in/article/building-health-data-ownership.html) covers what to put in the contract.

## Stage 4: Post-Construction, Operate, Monitor and Maintain

A building spends a few years being built and many decades being used. Post-construction is where the twin pays back the effort of the earlier stages.

#### Continuous structural health monitoring

Permanent sensors track settlement, tilt, crack movement and vibration against the handover baseline, so a slow drift is visible years before it becomes a visible defect. Our guide to [continuous building monitoring with IoT sensors](https://sentratech.in/blogs/continuous-building-shm-iot-sensors.html) explains which parameters matter and how alerts are set, and the [buildings and high-rise monitoring](https://sentratech.in/industries/buildings-highrise-monitoring.html) page shows typical layouts.

#### Facility and asset management

The asset register from handover becomes the backbone of daily operations. At the [APCRDA project in Amaravati](https://sentratech.in/case-studies/apcrda-digital-twin-facility-management.html), Clove Technologies deployed a facility management system linked to BIM and digital twin models: occupants raise requests by QR code, tickets are tied to a location and an asset, and managers see open work and recurring faults across the whole facility.

#### Predictive maintenance of building systems

Vibration and temperature sensors on pumps, chillers and fans, linked to the same model, turn maintenance from calendar-driven to condition-driven. Our article on [AI, IoT and BIM digital twins](https://sentratech.in/article/ai-iot-bim-digital-twin-predictive-maintenance.html) explains how the twin learns normal behaviour and forecasts faults.

#### Audits, events and future work

Periodic structural audits become faster and better targeted when the auditor starts from years of data instead of a blank sheet; see [structural audit vs structural health monitoring](https://sentratech.in/blogs/structural-audit-vs-structural-health-monitoring.html). After an earthquake, a fire or new excavation next door, the twin shows what changed against the baseline. When the building is eventually extended or retrofitted, the next project starts from an accurate model rather than another survey.

## Five Trends Making This Practical Now

1. **Reality capture has become fast and handheld.** SLAM LiDAR scanners capture a floor or a facade in minutes, which makes repeated scans during construction affordable rather than exceptional.

2. **Wireless sensors have removed the cabling barrier.** Battery-powered, long-range IoT sensors can be installed on neighbouring buildings and live structures in hours, with no trenching and little disruption.

3. **AI is good at the boring part.** Anomaly detection on sensor streams and defect detection on images filter thousands of readings down to the few that need an engineer's judgement.

4. **Owners are asking for information, not just buildings.** ISO 19650 and owner-defined information requirements are pushing structured data into contracts, so the handover model is a deliverable rather than a favour.

5. **Twins are scaling from buildings to cities.** Projects such as the Amaravati command centre show the same principle working across a whole capital, from land records to construction to live operations.

## What Changes When the Data Thread Holds

- **Fewer disputes.** Located, dated evidence of pre-existing condition and construction vibration settles neighbour claims on facts.

- **Earlier warnings.** Ground movement and structural response are visible while there is still time to change the method, not after damage.

- **Less rework.** Scan-vs-BIM checks catch deviations while they are cheap to correct.

- **A better handover.** The owner receives a usable model and a baseline, not boxes of documents.

- **Lower operating cost.** Maintenance follows condition, and audits and retrofits start from real data.

- **One version of the truth.** Owner, designer, contractor and facility manager look at the same asset, in the same place, with the same history.

## How to Start on Your Project

1. **Decide what the owner needs at handover, before design is frozen.** List the assets, data and formats the operations team will use. That list drives everything upstream.

2. **Capture the site and the neighbours before mobilisation.** A scan, a condition survey and a few weeks of baseline readings cost little compared with one unresolved damage claim.

3. **Monitor by risk, not by habit.** Instrument the deep excavation, the sensitive neighbour and the heritage wall; leave low-risk areas to periodic checks.

4. **Design permanent sensors into the model.** Embedded gauges and cable routes are cheap during construction and expensive afterwards.

5. **Verify the as-built.** Scan before concealment and at completion, and reconcile the model with what is actually there.

6. **Keep one platform through handover.** The monitoring data, model and asset register should pass to the owner intact, so the twin keeps running on day one of operations.

## How Sentra Fits

Sentra, by Clove Technologies, works across the whole lifecycle described here. Before construction we provide LiDAR and drone reality capture, [scan-to-BIM and digital engineering](https://sentratech.in/solutions/digital-engineering-and-documentation.html), condition surveys and [NDT](https://sentratech.in/solutions/advanced-non-destructive-testing-ndt.html). During construction we run [vibration](https://sentratech.in/solutions/construction-vibration-monitoring.html), [geotechnical](https://sentratech.in/solutions/geotechnical-and-foundation-monitoring.html) and adjacent-structure monitoring with Amber and Red alerts (see [construction and tunnelling monitoring](https://sentratech.in/industries/construction-tunnelling-monitoring.html)). At handover and beyond, our [digital twin service](https://sentratech.in/solutions/digital-twin.html) joins the model, the asset register and live [structural health monitoring](https://sentratech.in/solutions/structural-health-monitoring.html), so the same twin that watched the excavation keeps watching the finished building.

You do not need to buy every stage. Many clients start with a single risk, such as a deep basement next to an old building, and add stages as the value becomes clear. We start with a monitoring assessment of your project, and if a simpler approach fits better, we will say so.

## Frequently Asked Questions

#### What is a digital twin in construction?

It is a live digital record of a building or structure that starts before construction and continues through its life. A 3D or BIM model is linked to survey data, monitoring readings, test results and asset information, so owners, contractors and facility managers can see the asset's real condition and history in one place.

#### How is a digital twin different from BIM?

BIM is a structured model of what was designed or built: geometry plus information about each element. A digital twin connects that model to data from the real asset, such as sensor readings, inspections and maintenance records, and keeps it updated over time. BIM is usually the skeleton of the twin.

#### What should be captured before construction starts?

At minimum: a reality-capture survey of the site, a condition survey of neighbouring structures with defects located on the model, baseline readings of vibration, groundwater and tilt, and, where existing structures are being reused, non-destructive testing of their concrete and reinforcement.

#### Can a digital twin be created for an existing building?

Yes. A laser scan of the building is converted into a BIM model through scan-to-BIM, the asset register is built against that model, and sensors are added where monitoring is needed. Many twins start this way, with detail added over time.

#### Who owns the digital twin data after handover?

That depends on the contract, which is why it should be agreed early. Owners should require the model, asset data and monitoring records in exportable formats, so the twin can continue after the contractor or monitoring provider leaves.

#### Is a digital twin only worth it for large projects?

No. The full lifecycle approach suits large and complex projects, but smaller projects benefit from parts of it, such as a pre-construction condition survey and vibration monitoring for a basement next to older buildings. Start with the highest risk and grow from there.

Banner photo: [Highrises under construction near Financial district](https://commons.wikimedia.org/wiki/File:Highrises_under_construction_near_Financial_district.jpg) by iMahesh, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via Wikimedia Commons.

Related service [Infrastructure Digital Twins ](https://sentratech.in/solutions/digital-twin.html)

- [Digital Twin for Predictive Maintenance: How It Works, Benefits, Architecture & Implementation](https://sentratech.in/article/digital-twin-predictive-maintenance-sentra.html)

- [The Infrastructure That Thinks: How AI, IoT and BIM Give a Digital Twin a Brain of Its Own](https://sentratech.in/article/ai-iot-bim-digital-twin-predictive-maintenance.html)

- [The Future of Digital Twins: Mesh, Point Clouds, and Gaussian Splatting Compared](https://sentratech.in/blogs/future-digital-twins-mesh-point-cloud-gaussian-splatting.html)

[Request a monitoring assessment for your asset](https://sentratech.in/monitoring-assessment.html?source=digital-twin-in-construction-pre-to-post-construction)

## Planning a Project With Neighbours, Risk or a Long Life Ahead?

Tell us about the site, the structures around it and what the owner needs at handover. We will suggest what to capture before mobilisation, what to monitor during the works and how to hand over a twin the operations team can actually use.

[Request a Monitoring Assessment ](https://sentratech.in/monitoring-assessment.html?source=digital-twin-in-construction-pre-to-post-construction)
