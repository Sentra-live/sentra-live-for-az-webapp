# Scan-to-BIM with Handheld LiDAR: Workflow, Accuracy and Deliverables

> Scan to BIM with handheld LiDAR: the step-by-step workflow, the accuracy to expect (LOA20 to LOA30), choosing the LOD, and the deliverables to ask for.

Published: 2026-11-12  
Source: https://sentratech.in/blogs/scan-to-bim-handheld-lidar-workflow.html

A handheld SLAM scanner can capture a whole floor in the time a tripod scanner takes to set up a few positions. This guide walks through the scan-to-BIM workflow with handheld LiDAR, the accuracy you can expect, how to choose the level of development, and what a client should receive at the end.

Scan-to-BIM turns a laser scan of an existing building or structure into a BIM model that designers, contractors and facility teams can work with. Until recently the scan came from a terrestrial laser scanner on a tripod, moved and levelled dozens of times across a site. Handheld SLAM LiDAR scanners now capture the same building in a walk-through, which changes how quickly a survey can be done and how often it can be repeated. This guide covers the scan-to-BIM workflow with a handheld scanner, the accuracy you can expect, and what the client should receive at the end.

## What Scan-to-BIM Is For

Most buildings in India have no reliable as-built drawings. The original drawings were never updated, or the building has been extended, refitted or partly rebuilt since. Scan-to-BIM replaces assumptions with measured geometry. Common uses include:

- **Renovation and retrofit.** Architects and MEP designers need the real positions of walls, slabs, beams, shafts and services before they redesign a floor.

- **Facility and asset management.** Owners of offices, hospitals, campuses and plants want a model they can attach equipment, maintenance and space data to.

- **Construction verification.** Contractors compare what was built with the design model, floor by floor, before finishes hide the structure.

- **Heritage documentation.** Historic buildings need a measured record before conservation work, and often have no drawings at all. See our article on [monitoring India's heritage structures](https://sentratech.in/article/heritage-structure-monitoring-india.html).

- **Industrial plants and infrastructure.** Pipe racks, plant rooms, substations and bridges are modelled for upgrades, clash checks and [digital twins](https://sentratech.in/solutions/digital-twin.html).

## Handheld LiDAR vs Terrestrial Laser Scanning

A terrestrial laser scanner (TLS) sits on a tripod and captures a very accurate scan from each position. A full building needs many positions, and each one has to be set up, scanned and later registered to its neighbours. A handheld SLAM scanner captures continuously while the operator walks. SLAM (simultaneous localisation and mapping) works out where the scanner is at every moment from the LiDAR, camera and inertial data, so the point cloud is built as the operator moves through the building.

| Handheld SLAM LiDAR | Terrestrial laser scanner |

Capture | Continuous, while walking | Static, one setup at a time |

Field time | Minutes per floor on most buildings | Hours per floor, depending on setups |

Registration | Automatic, by SLAM and loop closure | Setup-to-setup, with targets or cloud-to-cloud |

Typical relative accuracy | About 5 mm to 1 cm, depending on device | Typically a few millimetres |

Best suited to | Whole buildings, MEP, plants, frequent rescans | Critical components needing the tightest tolerance |

On a highway bridge comparison published by XGRIDS, a handheld scan finished the whole project in about 6 hours against roughly 7.5 days for a TLS workflow, staying within 1 cm of the TLS baseline. Our [handheld SLAM vs TLS comparison](https://sentratech.in/case-studies/handheld-slam-vs-tls-highway-bridge-surveys.html) sets out the figures. TLS still has a place where a specific element needs the tightest possible tolerance, and many projects use both.

## The Scan-to-BIM Workflow, Step by Step

1. **Agree the purpose, LOD and accuracy.** Before anyone goes to site, the client and surveyor agree what the model is for, which elements it must contain, the level of development (LOD) and the accuracy required. This one step prevents most disputes later.

2. **Plan the site visit.** Get floor plans or sketches, arrange access to every room, riser, roof and plant room, and decide the scan routes. Doors should be open, and the route should pass through stairwells so each floor is tied to the next.

3. **Set control where it is needed.** If the model must sit in a project or national coordinate system, survey control points or RTK positioning tie the scan to it. For a model that only needs to be internally correct, the scanner's relative accuracy is often enough.

4. **Capture.** The operator walks the planned routes at a steady pace, closing loops by returning to known areas so the SLAM solution can correct drift. Long featureless corridors, glass and moving crowds are handled with route planning and extra passes.

5. **Process the point cloud.** Software such as [LixelStudio](https://sentratech.in/products/lixelstudio.html) optimises the trajectory, colours the points from the cameras, removes people and vehicles, merges scans and georeferences the result. The output is a single registered point cloud, usually exported as E57, LAS or a format Revit reads directly.

6. **Model.** BIM technicians build the model over the point cloud in Revit, ArchiCAD or similar: walls, slabs, columns, beams, openings, stairs, roofs and, if required, ducts, pipes, cable trays and equipment.

7. **Check the model against the scan.** A deviation analysis compares model surfaces with the point cloud and colours each element by how far it differs. Anything outside the agreed tolerance is corrected or explained.

8. **Deliver and hand over.** The model, point cloud, drawings and QA report are delivered in the agreed formats, with a short report of how the survey was done.

## How Accurate Is Handheld LiDAR?

Two numbers matter, and they are often confused:

- **Relative accuracy** is how accurately the scan measures distances within itself, for example the width of a room or the spacing of columns. This is what most BIM models need.

- **Absolute accuracy** is how accurately the scan sits in a real-world coordinate system. It matters when the model must line up with a site survey, a GIS or another dataset.

Current handheld scanners vary. The [Lixel L3](https://sentratech.in/products/lixel-l3.html) has a validated relative accuracy of 5 mm and an absolute accuracy of about 2 cm (RMSE) with its built-in RTK, and covers roughly 100 square metres of high-accuracy data in 10 minutes. The lighter [Lixel K2](https://sentratech.in/products/lixel-k2.html) gives 1 cm relative and 3 cm absolute accuracy. The full range is on our [laser scanners](https://sentratech.in/products/laser-scanners.html) page.

Survey specifications often state accuracy as a Level of Accuracy (LOA) band, as defined by the US Institute of Building Documentation (USIBD). The bands are a useful way to agree a requirement in writing:

USIBD band | Accuracy range | Typical use |

LOA20 | 15 mm to 50 mm | Space planning, massing, general as-builts |

LOA30 | 5 mm to 15 mm | Architectural and MEP design, most renovation work |

LOA40 | 1 mm to 5 mm | Fabrication, tight interfaces, critical structural detail |

A good handheld scan sits comfortably in LOA20 to LOA30, which covers most building and plant work. Where a specification calls for LOA40, plan on TLS or a combined survey for those elements. Note too that the model is never more accurate than the scan, and modelling simplifies geometry: a wall that leans slightly is often modelled as vertical. The specification should say whether the model must follow such deviations or not.

## Choosing the Level of Development

LOD describes how much detail each model element carries. The scale runs from LOD 100 (conceptual) to LOD 500 (verified as-built). For existing buildings, most scan-to-BIM work is specified at LOD 200 or LOD 300:

- **LOD 200:** elements with approximate size, shape and location. Enough for space planning and early design.

- **LOD 300:** elements with accurate size, shape, location and orientation as measured. The usual choice for renovation design and facility management.

- **LOD 350 and above:** adds connections, supports and interfaces between systems. Used for detailed MEP coordination.

The LOD can differ by discipline. A common specification is architecture and structure at LOD 300 and MEP at LOD 200, with plant rooms raised to LOD 300. Writing this down as an element-by-element table avoids paying for detail nobody uses.

## Deliverables to Expect

Deliverable | Typical formats | What it is used for |

Registered point cloud | E57, LAS/LAZ, RCP/RCS | The measured record. Reused for future checks and other models |

BIM model | RVT, IFC | Design, coordination and facility management |

2D drawings | DWG, PDF | Plans, sections and elevations extracted from the model |

Mesh or Gaussian splat | OBJ, PLY, 3DGS viewers | Photo-real walk-throughs for stakeholders |

Deviation and QA report | PDF | Shows the model meets the agreed tolerance |

Survey report | PDF | Equipment, method, control, coverage and known gaps |

Ask for the point cloud as well as the model. It costs little extra, and it lets the next consultant check or extend the model without another site visit. Mesh and Gaussian splat outputs are covered in our post on [mesh, point clouds and Gaussian splatting](https://sentratech.in/blogs/future-digital-twins-mesh-point-cloud-gaussian-splatting.html).

## Common Pitfalls

- **No agreed LOD or tolerance.** "As-built model" means different things to different people. Agree it per element before the survey.

- **Missed rooms.** Locked rooms, false ceilings and roof areas are where gaps appear. Plan access and decide early whether ceiling voids must be opened.

- **Featureless spaces.** Long plain corridors, tunnels and open car parks give SLAM little to lock on to. Extra loops and control points keep drift in check.

- **Glass and reflective surfaces.** Facades, mirrors and polished floors create false points that need cleaning.

- **Modelling beyond the scan.** Hidden services cannot be modelled from a scan of a closed ceiling. The model should mark which elements are measured and which are assumed.

## From BIM to Digital Twin

A scan-to-BIM model records a building on the day it was scanned. Linking it to live sensor data, maintenance records and repeat scans turns it into a digital twin. Sensors such as [tiltmeters](https://sentratech.in/products/tiltmeter.html) and crack meters can then report against the element they are fixed to. Repeat handheld scans, cheap enough to do every few months, show how a structure is changing over time. Our [guide to LiDAR for infrastructure digital twins](https://sentratech.in/article/3d-laser-scanning-lidar-infrastructure-digital-twins.html) covers that next step, and our [digital engineering and documentation](https://sentratech.in/solutions/digital-engineering-and-documentation.html) team delivers scan-to-BIM in India to ISO 19650 information management principles.

## Frequently Asked Questions

#### What is scan to BIM?

Scan to BIM is the process of laser scanning an existing building or structure and using the resulting point cloud to build an accurate BIM model. The model records the real geometry of walls, floors, structure and services, rather than the geometry shown on old drawings.

#### Is handheld LiDAR accurate enough for scan to BIM?

For most building and plant work, yes. Current handheld SLAM scanners achieve relative accuracy of about 5 mm to 1 cm, which fits the LOA20 to LOA30 bands used for renovation design and facility management. Elements that need millimetre tolerances are better scanned with a terrestrial laser scanner.

#### What LOD is used for scan to BIM?

Most scan-to-BIM projects for existing buildings are specified at LOD 200 or LOD 300. LOD 300 is the usual choice for renovation design and facility management. The LOD can be set per discipline, for example architecture and structure at LOD 300 and MEP at LOD 200.

#### What deliverables should a scan-to-BIM project include?

A registered point cloud (E57, LAS or RCP), the BIM model (RVT and IFC), 2D drawings extracted from the model, a deviation report showing the model meets the agreed tolerance, and a survey report describing the method, control and any areas that could not be scanned.

Related service [Digital Engineering & Documentation ](https://sentratech.in/solutions/digital-engineering-and-documentation.html)

- [Digital Twin for Predictive Maintenance: How It Works, Benefits, Architecture & Implementation](https://sentratech.in/article/digital-twin-predictive-maintenance-sentra.html)

- [The Infrastructure That Thinks: How AI, IoT and BIM Give a Digital Twin a Brain of Its Own](https://sentratech.in/article/ai-iot-bim-digital-twin-predictive-maintenance.html)

- [Digital Twin in Construction: Building Intelligence from Pre-Construction to Post-Construction](https://sentratech.in/article/digital-twin-in-construction-pre-to-post-construction.html)

[Request a monitoring assessment for your asset](https://sentratech.in/monitoring-assessment.html?source=scan-to-bim-handheld-lidar-workflow)

## Plan a Scan-to-BIM Survey

Tell us about the building or structure, what the model is for and the accuracy you need. We will recommend the scanner, the LOD for each discipline and the deliverables, and give you a timeline for capture and modelling.

[Talk to Our Scan-to-BIM Team ](https://sentratech.in/contact.html?enquiry=1&amp;product=Lixel%20L3&amp;source=scan-to-bim-handheld-lidar-workflow)
