/* ==========================================================================
   Resources Hub: data + interaction logic
   Unifies Blogs, Case Studies and Articles into one filterable page.
   ========================================================================== */

(function () {
    'use strict';

    var RESOURCES = [
        // ---------- Blogs ----------
        {
            id: 'blog-visual-positioning-system-vps-indoor-outdoor-navigation',
            title: 'Visual Positioning System (VPS): How 3D Scanning Enables Indoor and Outdoor Navigation',
            excerpt: 'What a visual positioning system is, why GPS fails indoors, how VPS matches a camera view to a 3D map, and how handheld LiDAR scanning builds that map for hospitals, airports and campuses.',
            category: 'Digital Twin',
            color: 'orange',
            type: 'blogs',
            date: '22 Dec 2026',
            image: './image/blogs/banners/blogs_visual-positioning-system-vps-indoor-outdoor-navigation.webp',
            link: './blogs/visual-positioning-system-vps-indoor-outdoor-navigation.html',
            featured: true
        },
        {
            id: 'blog-non-destructive-testing-of-concrete-rebound-hammer-upv',
            title: 'Non-Destructive Testing of Concrete: Rebound Hammer, UPV and Other NDT Tests Explained',
            excerpt: 'How the rebound hammer and ultrasonic pulse velocity tests work, how to read the results against IS codes, and when to add cover meter, half-cell, carbonation and core tests.',
            category: 'Advanced NDT',
            color: 'orange',
            type: 'blogs',
            date: '20 Dec 2026',
            image: './image/blogs/banners/blogs_non-destructive-testing-of-concrete-rebound-hammer-upv.webp',
            link: './blogs/non-destructive-testing-of-concrete-rebound-hammer-upv.html',
            featured: true
        },
        {
            id: 'blog-what-is-a-piezometer-types-working-principle',
            title: 'What Is a Piezometer? Types, Working Principle & Applications',
            excerpt: 'Piezometer types, from standpipe to vibrating wire, how they work and are installed, and where they are used in dams, embankments, excavations, tunnels and slopes.',
            category: 'Sensor Technology',
            color: 'orange',
            type: 'blogs',
            date: '26 Nov 2026',
            image: './image/blogs/banners/blogs_what-is-a-piezometer-types-working-principle.webp',
            link: './blogs/what-is-a-piezometer-types-working-principle.html',
            featured: true
        },
        {
            id: 'blog-structural-audit-vs-structural-health-monitoring',
            title: 'Structural Audit vs Structural Health Monitoring: What Building Owners Actually Need',
            excerpt: 'What a structural audit and structural health monitoring each involve, when an audit is mandatory in India, and how owners decide which they need, or how to use both.',
            category: 'Structural Health',
            color: 'orange',
            type: 'blogs',
            date: '19 Nov 2026',
            image: './image/blogs/banners/blogs_structural-audit-vs-structural-health-monitoring.webp',
            link: './blogs/structural-audit-vs-structural-health-monitoring.html',
            featured: true
        },
        {
            id: 'blog-scan-to-bim-handheld-lidar-workflow',
            title: 'Scan-to-BIM with Handheld LiDAR: Workflow, Accuracy and Deliverables',
            excerpt: 'How scan to BIM works with a handheld SLAM scanner: the step-by-step workflow, the accuracy to expect, choosing the LOD, and the point cloud, model and QA deliverables to ask for.',
            category: 'Digital Twin',
            color: 'orange',
            type: 'blogs',
            date: '12 Nov 2026',
            image: './image/blogs/banners/blogs_scan-to-bim-handheld-lidar-workflow.webp',
            link: './blogs/scan-to-bim-handheld-lidar-workflow.html',
            featured: true
        },
        {
            id: 'blog-tiltmeters-high-rise-building-monitoring',
            title: 'Tiltmeters for Skyscrapers, Twin Towers, Sky Parks and High-Rise Buildings: Placement, Alarm Limits and Reading the Data',
            excerpt: 'Where to put tiltmeters on a tall building, linked twin towers and sky parks, the tilt alarm limits engineers use from 1:1000 to 1:500, and how to separate real movement from the daily thermal cycle.',
            category: 'Structural Health',
            color: 'orange',
            type: 'blogs',
            date: '6 Nov 2026',
            image: './image/blogs/banners/blogs_tiltmeters-high-rise-building-monitoring.webp',
            link: './blogs/tiltmeters-high-rise-building-monitoring.html',
            featured: true
        },
        {
            id: 'blog-building-monitoring-readiness-checklist',
            title: 'Is Your Building Ready for Continuous Monitoring? A Pre-Installation Checklist',
            excerpt: 'Purpose, drawings, a condition survey, sensor locations, access, signal, alert thresholds, data access and a baseline: what to have ready before a building monitoring installation.',
            category: 'Structural Health',
            color: 'orange',
            type: 'blogs',
            date: '27 Oct 2026',
            image: './image/blogs/banners/blogs_building-continuous-monitoring-readiness-checklist.webp',
            link: './blogs/building-continuous-monitoring-readiness-checklist.html',
            featured: true
        },
        {
            id: 'blog-railway-track-monitoring-system',
            title: 'Railway Track Monitoring Systems: What to Measure and Why',
            excerpt: 'Track geometry, rail temperature and stress, formation settlement, dynamic response, transition zones and slopes: what to measure on Indian rail lines, and why.',
            category: 'Rail Infrastructure',
            color: 'blue',
            type: 'blogs',
            date: '23 Oct 2026',
            image: './image/blogs/banners/blogs_railway-track-monitoring-system.webp',
            link: './blogs/railway-track-monitoring-system.html',
            featured: true
        },
        {
            id: 'blog-early-warning-plan-critical-infrastructure',
            title: 'How to Build an Early-Warning Plan for Critical Infrastructure: A 6-Step Checklist',
            excerpt: 'Rank assets by consequence, name how each one fails, set tiered thresholds, keep data flowing through the storm and decide in advance who acts on an alert.',
            category: 'Infrastructure',
            color: 'teal',
            type: 'blogs',
            date: '12 Oct 2026',
            image: './image/blogs/banners/blogs_early-warning-plan-critical-infrastructure-checklist.webp',
            link: './blogs/early-warning-plan-critical-infrastructure-checklist.html',
            featured: true
        },
        {
            id: 'blog-shm-cost-factors',
            title: 'How Much Does Structural Health Monitoring Cost? What Drives the Price',
            excerpt: 'Measurement points, static or dynamic monitoring, connectivity, site access, duration and reporting: what sets the cost of an SHM programme, and how a pilot fixes the budget.',
            category: 'Structural Health',
            color: 'orange',
            type: 'blogs',
            date: '3 Oct 2026',
            image: './image/blogs/banners/blogs_structural-health-monitoring.webp',
            link: './blogs/structural-health-monitoring-cost-factors.html',
            featured: true
        },
        {
            id: 'blog-slope-stability-monitoring-mining',
            title: 'Slope Stability Monitoring in Mining: Sensors & Early Warning for Open-Pit Mines',
            excerpt: 'How open-pit slopes fail, the accelerating movement that warns of collapse, and how radar, prisms, GNSS, inclinometers and piezometers feed alarm thresholds and response plans.',
            category: 'Mining',
            color: 'rose',
            type: 'blogs',
            date: '25 Sep 2026',
            image: './image/blogs/banners/blogs_slope-stability-monitoring-mining.webp',
            link: './blogs/slope-stability-monitoring-mining.html',
            featured: true
        },
        {
            id: 'blog-what-is-strain-gauge',
            title: 'What Is a Strain Gauge? Types, Working Principle & Applications',
            excerpt: 'How strain gauges work, the gauge factor formula, the main types (foil, semiconductor, rosette, vibrating wire), and where they fit in structural monitoring.',
            category: 'Sensor Technology',
            color: 'blue',
            type: 'blogs',
            date: '10 Aug 2026',
            image: './image/blogs/banners/blogs_what-is-a-strain-gauge-types-working-principle.webp',
            link: './blogs/what-is-a-strain-gauge-types-working-principle.html',
            featured: true
        },
        {
            id: 'blog-what-is-inclinometer',
            title: 'What Is an Inclinometer? Digital Tiltmeters Explained',
            excerpt: 'How digital inclinometers and tiltmeters measure tilt and rotation, and where they are used in slope, structural and rail monitoring.',
            category: 'Sensor Technology',
            color: 'orange',
            type: 'blogs',
            date: '3 Aug 2026',
            image: './image/blogs/banners/blogs_what-is-an-inclinometer-digital-tiltmeter-guide.webp',
            link: './blogs/what-is-an-inclinometer-digital-tiltmeter-guide.html'
        },
        {
            id: 'blog-what-is-accelerometer',
            title: 'What Is an Accelerometer Sensor? Working Principle, Types & Applications',
            excerpt: 'How accelerometer sensors work, piezoelectric vs capacitive MEMS vs tri-axial types, and their role in seismic and machinery monitoring.',
            category: 'Sensor Technology',
            color: 'purple',
            type: 'blogs',
            date: '20 Jul 2026',
            image: './image/blogs/banners/blogs_what-is-an-accelerometer-sensor-guide.webp',
            link: './blogs/what-is-an-accelerometer-sensor-guide.html'
        },
        {
            id: 'blog-what-is-data-logger',
            title: 'What Is a Data Logger? Types, How They Work & How to Choose One',
            excerpt: 'What a data logger is, the main types available, and what to look for when choosing one for remote infrastructure monitoring.',
            category: 'IoT Sensors',
            color: 'teal',
            type: 'blogs',
            date: '27 Jul 2026',
            image: './image/blogs/banners/blogs_what-is-a-data-logger-types-guide.webp',
            link: './blogs/what-is-a-data-logger-types-guide.html'
        },
        {
            id: 'blog-dam-safety-monitoring',
            title: 'Dam Safety Monitoring: How LiDAR, Drones, Sensors & Digital Twins Are Transforming Dam Inspection',
            excerpt: 'How LiDAR, drone survey, IoT sensors and digital twins are transforming dam safety monitoring and inspection, from spillways and embankments to seepage and deformation.',
            category: 'Dams',
            color: 'orange',
            type: 'blogs',
            date: '16 Sep 2026',
            image: './image/blogs/banners/blogs_dam-safety-monitoring-lidar-drones-digital-twins.webp',
            link: './blogs/dam-safety-monitoring-lidar-drones-digital-twins.html',
            featured: true
        },
        {
            id: 'blog-gnss-displacement-monitoring',
            title: 'GNSS Displacement Monitoring: How Satellite Sensors Detect Ground & Structural Movement',
            excerpt: 'How GNSS monitoring turns satellite positioning into millimetre-level displacement records, what limits the accuracy, and where it fits alongside geotechnical instrumentation.',
            category: 'Geotechnical',
            color: 'teal',
            type: 'blogs',
            date: '9 Sep 2026',
            image: './image/blogs/banners/blogs_gnss-displacement-monitoring.webp',
            link: './blogs/gnss-displacement-monitoring-satellite-sensors.html',
            featured: true
        },
        {
            id: 'blog-what-is-ground-penetrating-radar',
            title: 'What Is Ground Penetrating Radar (GPR)? A Technical Guide for Roads and Tunnels',
            excerpt: 'How GPR maps buried interfaces, utilities, voids, moisture and pavement layers for non-destructive road and tunnel monitoring.',
            category: 'Advanced NDT',
            color: 'orange',
            type: 'blogs',
            date: '8 Sep 2026',
            image: './image/blogs/banners/blogs_what-is-ground-penetrating-radar.webp',
            link: './blogs/what-is-ground-penetrating-radar-gpr-infrastructure-monitoring.html',
            featured: true
        },
        {
            id: 'blog-digital-twins-mesh-pointcloud-splatting',
            title: 'The Future of Digital Twins: Mesh, Point Clouds, and Gaussian Splatting Compared',
            excerpt: 'Discover how Mesh, Point Clouds, and Gaussian Splatting are transforming Digital Twins, BIM, and laser scanning for the AEC industry.',
            category: 'Digital Twin',
            color: 'purple',
            type: 'blogs',
            date: '24 Jul 2026',
            image: './image/blogs/banners/blogs_future-digital-twins-mesh-point-cloud-gaussian-splatting.webp',
            link: './blogs/future-digital-twins-mesh-point-cloud-gaussian-splatting.html',
            featured: true
        },
        {
            id: 'blog-seismic-monitoring',
            title: 'Seismic Monitoring for Buildings and Critical Infrastructure',
            excerpt: 'How IoT-enabled seismic monitoring systems protect buildings, bridges, dams, and tunnels from earthquake damage through real-time structural assessment.',
            category: 'Structural Health',
            color: 'blue',
            type: 'blogs',
            date: '15 Jun 2026',
            image: './image/blogs/banners/blogs_seismic-monitoring-buildings-critical-infrastructure.webp',
            link: './blogs/seismic-monitoring-buildings-critical-infrastructure.html'
        },
        {
            id: 'blog-construction-vibrations',
            title: 'Monitoring Construction-Induced Vibrations in Urban Environments',
            excerpt: 'Best practices for monitoring construction vibrations in dense urban settings, from pile driving to demolition by using real-time IoT sensor networks.',
            category: 'Structural Monitoring',
            color: 'orange',
            type: 'blogs',
            date: '10 Jun 2026',
            image: './image/blogs/banners/blogs_monitoring-construction-induced-vibrations.webp',
            link: './blogs/monitoring-construction-induced-vibrations.html'
        },
        {
            id: 'blog-bridge-warning-signs',
            title: '10 Early Warning Signs Your Bridge Needs Continuous Monitoring',
            excerpt: 'From cracking patterns to vibration anomalies; discover the 10 critical indicators that demand real-time structural health monitoring for bridges.',
            category: 'Bridge Safety',
            color: 'rose',
            type: 'blogs',
            date: '5 Jun 2026',
            image: './image/blogs/banners/blogs_10-early-warning-signs-bridge-continuous-monitoring.webp',
            link: './blogs/10-early-warning-signs-bridge-continuous-monitoring.html',
            featured: true
        },
        {
            id: 'blog-pump',
            title: 'Intelligent Pump House Monitoring & Control',
            excerpt: 'Intelligent monitoring and control system for pump houses with 40% energy savings.',
            category: 'Smart Pumping',
            color: 'teal',
            type: 'blogs',
            date: '20 May 2026',
            image: './image/blogs/banners/blogs_intelligent-pump-house-monitoring-and-control.webp',
            link: './blogs/intelligent-pump-house-monitoring-and-control.html'
        },
        {
            id: 'blog-iot',
            title: 'Advanced IoT Solutions',
            excerpt: 'Comprehensive IoT implementation with smart sensors and real-time data analytics.',
            category: 'IoT Sensors',
            color: 'blue',
            type: 'blogs',
            date: '15 Apr 2026',
            image: './image/blogs/banners/blogs_advanced-iot-solutions.webp',
            link: './blogs/advanced-iot-solutions.html'
        },
        {
            id: 'blog-facility',
            title: 'Asset Monitoring & Facility Management',
            excerpt: 'Comprehensive IoT implementation with smart sensors for real-time monitoring and management.',
            category: 'Facility Management',
            color: 'purple',
            type: 'blogs',
            date: '1 Mar 2026',
            image: './image/blogs/banners/blogs_asset-monitoring-facility-management.webp',
            link: './blogs/asset-monitoring-facility-management.html'
        },
        {
            id: 'blog-realtime',
            title: 'Real-Time Monitoring Solutions',
            excerpt: 'Transforming infrastructure safety & performance with always-on sensor networks.',
            category: 'Monitoring',
            color: 'teal',
            type: 'blogs',
            date: '15 Jan 2026',
            image: './image/blogs/banners/blogs_real-time-monitoring-solutions-transforming-infrastructure-safety-performance.webp',
            link: './blogs/real-time-monitoring-solutions-transforming-infrastructure-safety-performance.html'
        },
        {
            id: 'blog-fatigue',
            title: 'Fatigue Life Assessment',
            excerpt: 'Extending the service life of structures with IoT-powered monitoring.',
            category: 'Fatigue Analysis',
            color: 'blue',
            type: 'blogs',
            date: '1 Dec 2025',
            image: './image/blogs/banners/blogs_fatigue-life-assessment.webp',
            link: './blogs/fatigue-life-assessment.html'
        },
        {
            id: 'blog-shm',
            title: 'Structural Health Monitoring',
            excerpt: 'Continuous SHM that protects infrastructure, cuts maintenance spend, and prolongs asset life.',
            category: 'Structural Health',
            color: 'orange',
            type: 'blogs',
            date: '15 Oct 2025',
            image: './image/blogs/banners/blogs_structural-health-monitoring.webp',
            link: './blogs/structural-health-monitoring.html'
        },
        {
            id: 'blog-bridge-damage',
            title: 'Top 5 Hidden Structural Damages Manual Bridge Inspection Misses',
            excerpt: 'Bridge inspection plays a critical role in maintaining infrastructure safety and operational continuity.',
            category: 'Bridge Safety',
            color: 'rose',
            type: 'blogs',
            date: '1 Sep 2025',
            image: './image/blogs/banners/blogs_top-5-hidden-structural-damages-bridge-inspection.webp',
            link: './blogs/top-5-hidden-structural-damages-bridge-inspection.html',
            featured: true
        },
        {
            id: 'blog-bridge-scour-monitoring',
            title: 'Bridge Scour: How IoT Sensors and Digital Twins Catch What Inspections Miss',
            excerpt: 'Bridge scour erodes the soil around bridge piers and is the leading cause of bridge collapse. Learn how IoT sensors and digital twins detect it before it becomes a failure.',
            category: 'Bridge Safety',
            color: 'rose',
            type: 'blogs',
            date: '15 Aug 2026',
            image: './image/blogs/banners/blogs_bridge-scour-iot-sensors-digital-twins.webp',
            link: './blogs/bridge-scour-monitoring-iot-digital-twins.html'
        },
        {
            id: 'blog-building-shm-iot',
            title: 'Continuous Building Monitoring with IoT Sensors: What Actually Gets Measured',
            excerpt: 'Buildings settle, sway, and crack over time. Continuous structural health monitoring with IoT sensors gives owners real-time data to act before small issues grow.',
            category: 'Structural Health',
            color: 'orange',
            type: 'blogs',
            date: '25 Aug 2026',
            image: './image/blogs/banners/blogs_continuous-building-monitoring-iot-sensors.webp',
            link: './blogs/continuous-building-shm-iot-sensors.html',
            featured: true
        },

        // ---------- Case Studies ----------
        {
            id: 'cs-hospital-lidar-scanning-vps-navigation-kerala',
            title: 'Hospital LiDAR Scanning for Indoor and Outdoor VPS Navigation in Kerala',
            excerpt: 'Lixel K2 scanner rental, two days of LiDAR scanning and VPS data support for a Kerala firm building indoor and outdoor navigation for a hospital.',
            category: 'Digital Twin',
            color: 'orange',
            type: 'case-studies',
            date: '22 Dec 2026',
            image: './image/case-studies/banners/case_studies_hospital-lidar-scanning-vps-navigation-kerala.webp',
            link: './case-studies/hospital-lidar-scanning-vps-navigation-kerala.html',
            featured: true
        },
        {
            id: 'cs-apcrda-digital-twin-facility-management',
            title: 'APCRDA Digital Twin and Facility Management: Real-Time Asset Tracking and Centralised Oversight',
            excerpt: 'A BIM and digital twin based facility management system at the APCRDA project: QR-code service requests, work orders, asset tracking and a phased rollout across building services.',
            category: 'Digital Twin',
            color: 'orange',
            type: 'case-studies',
            date: '25 Nov 2026',
            image: './image/case-studies/banners/case_studies_apcrda-digital-twin-facility-management.webp',
            link: './case-studies/apcrda-digital-twin-facility-management.html',
            featured: true
        },
        {
            id: 'cs-amaravati-capital-city-digital-twin',
            title: 'Amaravati Capital City Digital Twin: A Unified Geospatial Platform for Planning and Monitoring',
            excerpt: 'The city-scale digital twin behind Amaravati\'s command centre: land pooling records, BIM models, construction progress, drone, CCTV and IoT feeds and funding reports on one geospatial base.',
            category: 'Smart Cities',
            color: 'orange',
            type: 'case-studies',
            date: '13 Nov 2026',
            image: './image/case-studies/banners/case_studies_amaravati-capital-city-digital-twin.webp',
            link: './case-studies/amaravati-capital-city-digital-twin.html',
            featured: true
        },
        {
            id: 'cs-substation-digital-asset-management',
            title: 'Digital Asset Management & Digital Twin for Substation - Bathupally TGNPDCL',
            excerpt: 'TGNPDCL\'s Bathupally substation as a digital twin: 360° imagery, a 3D asset model and point cloud in one viewer, with measurements, maintenance POIs and construction records.',
            category: 'Smart Substation',
            color: 'orange',
            type: 'case-studies',
            date: '30 Sep 2026',
            image: './image/case-studies/banners/case_studies_substation-digital-asset-management-predictive-maintenance.webp',
            link: './case-studies/substation-digital-asset-management-predictive-maintenance.html',
            featured: true
        },
        {
            id: 'cs-handheld-slam-vs-tls-highway-bridge-surveys',
            title: 'Handheld SLAM vs. TLS for Highway Bridge Surveys, A Comparison Study',
            excerpt: 'Comparison study: handheld SLAM scanning cut highway bridge survey field time by 16x and total project time by 29x compared to terrestrial laser scanning, with sub-1cm accuracy and 90% automated point cloud cleanup.',
            category: 'Comparison Study',
            color: 'orange',
            type: 'case-studies',
            date: '17 Sep 2026',
            image: './image/case-studies/banners/case_studies_handheld-slam-vs-tls-highway-bridge-surveys.webp',
            link: './case-studies/handheld-slam-vs-tls-highway-bridge-surveys.html',
            featured: true
        },
        {
            id: 'cs-railway-fatigue-life',
            title: 'Railway Bridge Fatigue Life Assessment and Load Testing',
            excerpt: 'Instrumentation, controlled load testing, FE model calibration and residual fatigue life assessment of two steel railway bridges ahead of higher axle loads.',
            category: 'Railways',
            color: 'rose',
            type: 'case-studies',
            date: '28 Aug 2026',
            image: './image/case-studies/banners/case_studies_railway-bridge-fatigue-life-assessment-load-testing.webp',
            link: './case-studies/railway-bridge-fatigue-life-assessment-load-testing.html',
            featured: true
        },
        {
            id: 'cs-railway-digital-twin',
            title: 'Railway Bridge Digital Twin Using Drone and LiDAR Inspection',
            excerpt: 'A 40.23 m steel open web girder span in the Vijayawada Division captured by drone and terrestrial LiDAR, then modelled as a digital twin for South Central Railway.',
            category: 'Railways',
            color: 'orange',
            type: 'case-studies',
            date: '15 Aug 2026',
            image: './image/case-studies/banners/case_studies_railway-bridge-digital-twin-drone-lidar-inspection.webp',
            link: './case-studies/railway-bridge-digital-twin-drone-lidar-inspection.html',
            featured: true
        },
        {
            id: 'cs-highway-shm',
            title: 'Structural Health Monitoring of Highway Bridges',
            excerpt: 'Continuous SHM enabling early deterioration detection and predictive maintenance for aging highway infrastructure through real-time sensor data and engineering analytics.',
            category: 'Infrastructure',
            color: 'teal',
            type: 'case-studies',
            date: '16 Jul 2026',
            image: './image/case-studies/banners/case_studies_structural-health-monitoring-of-highway-bridges.webp',
            link: './case-studies/structural-health-monitoring-of-highway-bridges.html'
        },
        {
            id: 'cs-railway',
            title: 'IoT Bridge Monitoring & Sensor Installation on Railway Bridges',
            excerpt: '24×7 monitoring, instant alerts, and data-driven decisions for safer rail networks.',
            category: 'Railways',
            color: 'blue',
            type: 'case-studies',
            date: '1 Jun 2026',
            image: './image/case-studies/banners/case_studies_iot-bridge-monitoring-and-sensor-installation-on-railway-bridges.webp',
            link: './case-studies/iot-bridge-monitoring-and-sensor-installation-on-railway-bridges.html'
        },
        {
            id: 'cs-bridgepulse',
            title: 'BridgePulse: AI & Drone Technology for Bridge Health Monitoring',
            excerpt: 'Impact of implementation of IoT sensors and regularized monitoring devices on bridge health programs.',
            category: 'Bridge Safety',
            color: 'rose',
            type: 'case-studies',
            date: '1 Mar 2026',
            image: './image/case-studies/banners/case_studies_bridgepluse-ai-and-drone-technology-for-bridge-health-monitoring.webp',
            link: './case-studies/bridgepluse-ai-and-drone-technology-for-bridge-health-monitoring.html',
            featured: true
        },

        // ---------- Articles ----------
        {
            id: 'art-digital-twin-in-construction-pre-to-post-construction',
            title: 'Digital Twin in Construction: Building Intelligence from Pre-Construction to Post-Construction',
            excerpt: 'How a digital twin carries building intelligence through the whole lifecycle: site and neighbour surveys, construction monitoring, a usable handover model, and structural health monitoring in operation.',
            category: 'Digital Twin',
            color: 'purple',
            type: 'articles',
            date: '20 Dec 2026',
            image: './image/articles/article_digital-twin-in-construction-pre-to-post-construction.webp',
            link: './article/digital-twin-in-construction-pre-to-post-construction.html',
            featured: true
        },
        {
            id: 'art-ai-iot-bim-digital-twin-predictive-maintenance',
            title: 'The Infrastructure That Thinks: How AI, IoT and BIM Give a Digital Twin a Brain of Its Own',
            excerpt: 'How AI, IoT sensors and BIM turn a digital twin into a live model that thinks: replacing routine field visits with predictive maintenance to cut costs, reduce downtime and improve asset performance.',
            category: 'Digital Twin',
            color: 'purple',
            type: 'articles',
            date: '8 Dec 2026',
            image: './image/articles/article_ai-iot-bim-digital-twin-predictive-maintenance.webp',
            link: './article/ai-iot-bim-digital-twin-predictive-maintenance.html',
            featured: true
        },
        {
            id: 'art-how-to-choose-structural-health-monitoring-company-india',
            title: 'How to Choose a Structural Health Monitoring Company in India: 10 Questions to Ask',
            excerpt: 'Ten questions to ask any structural health monitoring provider in India, from experience and sensor calibration to data ownership, alert limits, support and pricing, plus a one-page checklist.',
            category: 'Consulting',
            color: 'orange',
            type: 'articles',
            date: '27 Nov 2026',
            image: './image/articles/article_how-to-choose-structural-health-monitoring-company-india.webp',
            link: './article/how-to-choose-structural-health-monitoring-company-india.html',
            featured: true
        },
        {
            id: 'art-tunnelling-vibration-settlement-monitoring',
            title: 'Tunnelling Vibration and Settlement Monitoring: Protecting the Buildings Above the Bore',
            excerpt: 'How tunnelling moves the ground, how damage risk to buildings above is assessed, and the settlement, tilt and vibration monitoring and trigger levels that protect them.',
            category: 'Rail Infrastructure',
            color: 'orange',
            type: 'articles',
            date: '20 Nov 2026',
            image: './image/articles/article_tunnelling-vibration-settlement-monitoring.webp',
            link: './article/tunnelling-vibration-settlement-monitoring.html',
            featured: true
        },
        {
            id: 'art-building-health-data-ownership',
            title: 'Who Owns Building Health Data? Owners, Contractors and Regulators',
            excerpt: 'Who has a claim to structural monitoring data in India, how copyright, the DPDP Act and RERA apply, and the data, export and handover terms owners and contractors should put in the contract.',
            category: 'Structural Health',
            color: 'orange',
            type: 'articles',
            date: '16 Nov 2026',
            image: './image/articles/article_building-health-data-ownership.webp',
            link: './article/building-health-data-ownership.html',
            featured: true
        },
        {
            id: 'art-morth-bridge-health-monitoring-guidelines',
            title: "MoRTH's Bridge Health Monitoring Rules: What National Highway Bridge Owners and Contractors Need to Know",
            excerpt: "Which national highway bridges need sensors under MoRTH's 2024 guidelines, what the May 2026 Model RFP specifies, who can bid, and what the July 2026 descoping circular means for existing contracts.",
            category: 'Bridge Safety',
            color: 'orange',
            type: 'articles',
            date: '6 Nov 2026',
            image: './image/articles/article_morth-bridge-health-monitoring-guidelines.webp',
            link: './article/morth-bridge-health-monitoring-guidelines.html',
            featured: true
        },
        {
            id: 'art-heritage-structure-monitoring-india',
            title: "Preserving India's Heritage: Why Historic Structures Need Continuous Monitoring",
            excerpt: "Construction, traffic and heavier monsoons are changing the conditions around India's monuments. What to monitor on a historic structure, how to do it without harming the fabric, and why a full year of data matters.",
            category: 'Structural Health',
            color: 'orange',
            type: 'articles',
            date: '27 Oct 2026',
            image: './image/articles/article_heritage-structure-monitoring-india.webp',
            link: './article/heritage-structure-monitoring-india.html',
            featured: true
        },
        {
            id: 'art-structural-health-monitoring-of-bridges',
            title: 'Structural Health Monitoring of Bridges: Sensors, Data and How It Works',
            excerpt: 'What a bridge SHM system measures, which sensors go where, how readings become alerts, and what the data showed on an in-service railway bridge and a 30-year-old highway bridge.',
            category: 'Bridge Safety',
            color: 'rose',
            type: 'articles',
            date: '23 Oct 2026',
            image: './image/articles/article_structural-health-monitoring-of-bridges.webp',
            link: './article/structural-health-monitoring-of-bridges.html',
            featured: true
        },
        {
            id: 'art-metro-rail-monitoring',
            title: 'Metro Rail Monitoring: Tunnels, Viaducts and Stations in Real Time',
            excerpt: 'Settlement and convergence in tunnels, pier tilt and dynamic response on viaducts, wall deflection and vibration at station excavations: what real-time monitoring tracks on a metro line, in construction and in service.',
            category: 'Rail Infrastructure',
            color: 'blue',
            type: 'articles',
            date: '5 Oct 2026',
            image: './image/articles/article_metro-rail-monitoring-tunnels-viaducts-stations.webp',
            link: './article/metro-rail-monitoring-tunnels-viaducts-stations.html',
            featured: true
        },
        {
            id: 'art-nepal-flash-floods-himalayan-infrastructure',
            title: "Nepal's Flash Floods: What India's Himalayan Roads, Rail and Dams Should Learn",
            excerpt: "A debris flow down the Trishuli valley outran the warning system built to catch it. Why the warning came late, and five lessons for monitoring India's Himalayan roads, railways, bridges and dams.",
            category: 'Smart Cities',
            color: 'teal',
            type: 'articles',
            date: '12 Oct 2026',
            image: './image/articles/article_nepal-flash-floods-early-warning-himalayan-infrastructure.webp',
            link: './article/nepal-flash-floods-early-warning-himalayan-infrastructure.html',
            featured: true
        },
        {
            id: 'art-shm-consulting-expert-advisory',
            title: 'SHM Consulting: How Expert Advisory Services Reduce Infrastructure Risk',
            excerpt: 'What SHM consulting covers, where monitoring programmes go wrong without it, and how advice on strategy, risk, technology selection and thresholds turns monitoring into risk reduction.',
            category: 'Consulting',
            color: 'orange',
            type: 'articles',
            date: '30 Sep 2026',
            image: './image/articles/article_shm-consulting-expert-advisory-infrastructure-risk.webp',
            link: './article/shm-consulting-expert-advisory-infrastructure-risk.html',
            featured: true
        },
        {
            id: 'art-port-marine-infrastructure-monitoring',
            title: 'Port & Marine Infrastructure Monitoring: Protecting Jetties, Quays & Offshore Structures',
            excerpt: 'How port infrastructure monitoring protects jetties, quay walls and offshore structures: corrosion, tilt, settlement, berthing and mooring loads, sensors and implementation.',
            category: 'Ports',
            color: 'blue',
            type: 'articles',
            date: '25 Sep 2026',
            image: './image/articles/article_port-marine-infrastructure-monitoring.webp',
            link: './article/port-marine-infrastructure-monitoring.html',
            featured: true
        },
        {
            id: 'art-predictive-maintenance-industrial',
            title: 'Predictive Maintenance for Industrial Facilities: How IoT Vibration Sensors Prevent Failure',
            excerpt: 'What IoT vibration sensors measure, which failure modes they catch weeks early, and how to build a predictive maintenance program that protects asset uptime.',
            category: 'Industrial',
            color: 'orange',
            type: 'articles',
            date: '7 Sep 2026',
            image: './image/articles/articles_predictive-maintenance-industrial-facilities.webp',
            link: './article/predictive-maintenance-industrial-facilities-iot-vibration-sensors.html'
        },
        {
            id: 'art-10-construction-technologies',
            title: '10 Construction Technologies Redefining the Industry',
            excerpt: 'AI, reality capture, digital twins, IoT, BIM beyond design, connected construction, XR, robotics, 3D printing and predictive monitoring: and how they converge.',
            category: 'Construction Tech',
            color: 'teal',
            type: 'articles',
            date: '21 Aug 2026',
            image: './image/articles/articles_10constructiontechnologiesredefiningtheindustry.webp',
            link: './article/10-construction-technologies-redefining-the-industry.html',
            featured: true
        },
        {
            id: 'art-madhya-pradesh-bridge-collapses-shm',
            title: 'Madhya Pradesh Bridge Collapses & Structural Health Monitoring',
            excerpt: 'A flood-swept bridge in Chitrakoot, a known defect that collapsed anyway in Raisen, and a brand-new overbridge that failed its first monsoon: why continuous monitoring closes the gap periodic inspection leaves open.',
            category: 'Structural Health',
            color: 'orange',
            type: 'articles',
            date: '28 Sep 2026',
            image: './image/articles/article_madhya-pradesh-bridge-collapses-structural-health-monitoring.webp',
            link: './article/madhya-pradesh-bridge-collapses-structural-health-monitoring.html',
            featured: true
        },
        {
            id: 'art-flood-monitoring-early-warning-system',
            title: 'Flood Monitoring & Early Warning System',
            excerpt: 'How real-time water-level sensing, threshold-based alerting, mobile warnings and downstream sirens turn upstream detection into evacuation time for communities.',
            category: 'Flood Early Warning',
            color: 'purple',
            type: 'articles',
            date: '27 Aug 2026',
            image: './image/articles/articles_floodmonitoringandearlywarningsystem.webp',
            link: './article/flood-monitoring-early-warning-system.html',
            featured: true
        },
        {
            id: 'art-ai-infrastructure-monitoring',
            title: 'AI Is Coming for Infrastructure Monitoring',
            excerpt: 'How AI transforms infrastructure monitoring: the signal chain, modal features, environmental normalisation, anomaly detection, computer-vision defect tracking and predictive digital twins.',
            category: 'AI & Monitoring',
            color: 'teal',
            type: 'articles',
            date: '15 Aug 2026',
            image: './image/articles/articles_ai_for_bridge_monitoring.webp',
            link: './article/ai-infrastructure-monitoring.html',
            featured: true
        },
        {
            id: 'art-3d-laser-scanning-lidar-digital-twins',
            title: '3D Laser Scanning & LiDAR for Infrastructure: How Reality Capture Powers Digital Twins',
            excerpt: 'How 3D laser scanning and LiDAR reality capture build the accurate spatial foundation for infrastructure digital twins: methods, workflow, point clouds, scan-to-BIM and real projects.',
            category: 'Digital Twin',
            color: 'purple',
            type: 'articles',
            date: '10 Sep 2026',
            image: './image/articles/article_3d-laser-scanning-lidar-infrastructure-digital-twins.webp',
            link: './article/3d-laser-scanning-lidar-infrastructure-digital-twins.html',
            featured: true
        },
        {
            id: 'art-digital-twin-predictive-maintenance',
            title: 'Digital Twin for Predictive Maintenance: How It Works, Benefits, Architecture & Implementation',
            excerpt: 'How a Digital Twin enables predictive maintenance: architecture, a 7-stage workflow, a maturity model, real infrastructure examples, benefits and rollout steps.',
            category: 'Digital Twin',
            color: 'purple',
            type: 'articles',
            date: '7 Aug 2026',
            image: './image/articles/article_digital-twin-predictive-maintenance-sentra.webp',
            link: './article/digital-twin-predictive-maintenance-sentra.html',
            featured: true
        },
        {
            id: 'art-revolutionizing-iot',
            title: 'IoT Infrastructure Monitoring: Sensors, Edge Gateways and Digital Twins',
            excerpt: 'Discover how IoT is transforming infrastructure monitoring with real-time data analytics, enabling proactive maintenance and optimized operations.',
            category: 'IoT Innovation',
            color: 'blue',
            type: 'articles',
            date: '10 Sep 2025',
            image: './image/articles/article_revolutionizing-infrastructure-monitoring-with-iot.webp',
            link: './article/revolutionizing-infrastructure-monitoring-with-iot.html'
        },
        {
            id: 'art-worldsensing-partnership',
            title: 'Celebrating One Year of Partnership: Clove Technologies & Worldsensing',
            excerpt: 'Clove Technologies and Worldsensing celebrate one year of partnership in India, advancing smarter, safer, and connected infrastructure monitoring through wireless IoT solutions.',
            category: 'Company News',
            color: 'orange',
            type: 'articles',
            date: '23 Jul 2026',
            image: './image/articles/worldsensing-official-reseller-india.png',
            link: './article/worldsensing-official-reseller-india.html',
            featured: true
        },
        {
            id: 'art-xgrids-reseller',
            title: 'Clove Technologies Becomes Authorized XGRIDS Reseller in India',
            excerpt: 'Clove Technologies is now an authorized reseller of XGRIDS products in India, offering Lixel K2, PortalCam and Lixel L2 Pro for advanced 3D reality capture, LiDAR, and Digital Twin solutions.',
            category: 'Company News',
            color: 'orange',
            type: 'articles',
            date: '23 Jul 2026',
            image: './image/articles/xgrids-authorized-reseller-india.webp',
            link: './article/xgrids-authorized-reseller-india.html',
            featured: true
        },
        {
            id: 'art-pump',
            title: 'Intelligent Pump House Monitoring & Control',
            excerpt: 'Transforming water infrastructure with IoT-driven efficiency, predictive maintenance, and energy optimization.',
            category: 'Smart Pumping',
            color: 'teal',
            type: 'articles',
            date: '26 Feb 2026',
            image: './image/articles/article_Intelligent%20Pump%20House%20Monitoring%20%26%20Control.webp',
            link: './article/intelligent-pump-house-monitoring-and-control.html',
            featured: true
        },
        {
            id: 'art-smartcities',
            title: 'Building Resilient Smart Cities with Data-Driven Insights',
            excerpt: 'Learn how connected IoT systems are shaping the future of urban planning and sustainable infrastructure.',
            category: 'Smart Cities',
            color: 'purple',
            type: 'articles',
            date: '3 Nov 2025',
            image: './image/articles/article_Building%20Resilient%20Smart%20Cities%20with%20Data-Driven%20Insights.webp',
            link: './article/building-resilient-smart-cities-with-data-driven-insights.html'
        },
        {
            id: 'art-rail-monitoring',
            title: 'Track to the Future: How Remote Monitoring Helps Safeguard Rail and Civil Infrastructure',
            excerpt: 'IoT sensors, wireless monitoring, and Digital Twin technology are reshaping the safety and longevity of aging rail and civil infrastructure assets worldwide.',
            category: 'Rail Infrastructure',
            color: 'orange',
            type: 'articles',
            date: '24 Jun 2026',
            image: './image/articles/article_track-to-the-future-remote-monitoring-rail-infrastructure.webp',
            link: './article/track-to-the-future-remote-monitoring-rail-infrastructure.html',
            featured: true
        }
    ];

    var TABS = [
        { id: 'all', label: 'All Resources', icon: 'fa-solid fa-layer-group' },
        { id: 'blogs', label: 'Blogs', icon: 'fa-solid fa-blog' },
        { id: 'case-studies', label: 'Case Studies', icon: 'fa-solid fa-award' },
        { id: 'articles', label: 'Articles', icon: 'fa-solid fa-newspaper' }
    ];

    var TYPE_ICON = {
        blogs: 'fa-solid fa-blog',
        'case-studies': 'fa-solid fa-award',
        articles: 'fa-solid fa-newspaper'
    };

    var TYPE_ACTION = {
        blogs: 'Read Blog',
        'case-studies': 'Read Case Study',
        articles: 'Read Article'
    };

    var state = {
        tab: 'all',
        search: '',
        categories: []
    };

    function parseDate(str) {
        if (!str) return 0;
        var parts = str.match(/(\d+)\s+(\w+)\s+(\d+)/);
        if (!parts) return 0;
        var months = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
        return new Date(parseInt(parts[3]), months[parts[2]] || 0, parseInt(parts[1])).getTime();
    }

    function sortByDate(arr) {
        return arr.slice().sort(function (a, b) { return parseDate(b.date) - parseDate(a.date); });
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function allCategories() {
        var seen = {};
        var out = [];
        RESOURCES.forEach(function (r) {
            if (!seen[r.category]) {
                seen[r.category] = true;
                out.push(r.category);
            }
        });
        return out;
    }

    function byType(type) {
        return RESOURCES.filter(function (r) { return r.type === type; });
    }

    function filteredResources() {
        var q = state.search.trim().toLowerCase();
        return RESOURCES.filter(function (r) {
            var matchesTab = state.tab === 'all' || r.type === state.tab;
            var matchesSearch = !q ||
                r.title.toLowerCase().indexOf(q) !== -1 ||
                r.excerpt.toLowerCase().indexOf(q) !== -1 ||
                r.category.toLowerCase().indexOf(q) !== -1;
            var matchesCategory = state.categories.length === 0 || state.categories.indexOf(r.category) !== -1;
            return matchesTab && matchesSearch && matchesCategory;
        });
    }

    function cardMarkup(r, variant) {
        var icon = TYPE_ICON[r.type] || 'fa-solid fa-sparkles';
        var action = TYPE_ACTION[r.type] || 'View';
        var variantClass = variant === 'featured' ? ' rh-card--featured' : (variant === 'compact' ? ' rh-card--compact' : '');
        var metaBits = [];
        if (r.date) metaBits.push('<span>' + escapeHtml(r.date) + '</span>');

        var titleTag = variant === 'compact' ? 'h4' : 'h3';

        return (
            '<a href="' + r.link + '" class="rh-card' + variantClass + '" data-id="' + r.id + '">' +
            '<div class="rh-card-banner rh-grad-' + r.color + (r.image ? ' has-image' : '') + '">' +
            (r.image ? '<img class="rh-card-img" src="' + r.image + '" alt="' + escapeHtml(r.title) + '" loading="lazy">' : '') +
            '<i class="' + icon + ' rh-banner-icon"></i>' +
            '<span class="rh-card-type"><i class="' + icon + '"></i></span>' +
            (variant !== 'compact' ? '<span class="rh-card-tag">' + escapeHtml(r.category) + '</span>' : '') +
            '</div>' +
            '<div class="rh-card-body">' +
            (variant === 'compact' ? '<span class="rh-card-tag" style="position:static;display:inline-block;margin-bottom:6px;background:transparent;border:0;padding:0;color:var(--accent-color);">' + escapeHtml(r.category) + '</span>' : '') +
            '<' + titleTag + ' class="rh-card-title">' + escapeHtml(r.title) + '</' + titleTag + '>' +
            '<p class="rh-card-excerpt">' + escapeHtml(r.excerpt) + '</p>' +
            '<div class="rh-card-foot">' +
            '<span class="rh-card-meta">' + metaBits.join('') + '</span>' +
            '<span class="rh-card-action">' + action + ' <i class="fa-solid fa-arrow-right"></i></span>' +
            '</div>' +
            '</div>' +
            '</a>'
        );
    }

    function renderHero() {
        $('#rh-count-blogs').text(byType('blogs').length);
        $('#rh-count-cs').text(byType('case-studies').length);
        $('#rh-count-articles').text(byType('articles').length);
    }

    function renderCategories() {
        var $wrap = $('#rh-categories');
        $wrap.empty();
        allCategories().forEach(function (cat) {
            var active = state.categories.indexOf(cat) !== -1;
            var $chip = $('<button type="button" class="rh-chip' + (active ? ' active' : '') + '">' + escapeHtml(cat) + '</button>');
            $chip.on('click', function () {
                var idx = state.categories.indexOf(cat);
                if (idx === -1) state.categories.push(cat); else state.categories.splice(idx, 1);
                render();
            });
            $wrap.append($chip);
        });
    }

    function renderTabs() {
        var $wrap = $('#rh-tabs');
        $wrap.empty();
        TABS.forEach(function (tab) {
            var $btn = $('<button type="button" class="rh-tab' + (state.tab === tab.id ? ' active' : '') + '"><i class="' + tab.icon + '"></i><span>' + tab.label + '</span></button>');
            $btn.on('click', function () {
                state.tab = tab.id;
                render();
                var target = document.getElementById('rh-section-' + tab.id);
                if (target) {
                    setTimeout(function () {
                        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 110, behavior: 'smooth' });
                    }, 80);
                }
            });
            $wrap.append($btn);
        });
    }

    function marqueeCardMarkup(r) {
        var typeLabel = r.type === 'blogs' ? 'Blog' : (r.type === 'case-studies' ? 'Case Study' : 'Article');
        return (
            '<a href="' + r.link + '" class="marquee-card">' +
            '<div class="marquee-card-img">' +
            (r.image ? '<img src="' + r.image + '" alt="' + escapeHtml(r.title) + '" loading="lazy">' : '') +
            '<span class="marquee-card-type type-' + r.type + '">' + typeLabel + '</span>' +
            '</div>' +
            '<div class="marquee-card-body">' +
            '<span class="marquee-card-cat">' + escapeHtml(r.category) + '</span>' +
            '<h4>' + escapeHtml(r.title) + '</h4>' +
            '</div>' +
            '</a>'
        );
    }

    function renderRecent(filtered) {
        var $section = $('#rh-recent');
        var pool = filtered.length ? filtered : RESOURCES;
        var ordered = sortByDate(pool).slice(0, 6);

        if (!ordered.length) {
            $section.hide();
            return;
        }
        $section.show();

        var cardsHtml = ordered.map(marqueeCardMarkup).join('');
        // Duplicate the set so the CSS marquee animation (translateX to -50%) loops seamlessly.
        var trackHtml = ordered.length > 1 ? cardsHtml + cardsHtml : cardsHtml;

        var html = '<div class="insight-marquee insight-marquee--single">' +
            '<div class="marquee-row">' +
            '<div class="marquee-track">' + trackHtml + '</div>' +
            '</div>' +
            '</div>';

        $('#rh-recent-grid').html(html);
        $('#rh-recent-heading').text(state.search ? 'Search Results for "' + state.search + '"' : 'Recently Published');
    }

    function renderCarousel(type, filtered) {
        var items = sortByDate(filtered.filter(function (r) { return r.type === type; }));
        var $section = $('#rh-section-' + type);
        var $track = $section.find('.rh-track');

        if (!items.length) {
            $track.empty();
            $section.hide();
            return;
        }
        $section.show();
        $section.find('.rh-section-count').text(items.length);

        $track.html(items.map(function (r) { return cardMarkup(r, 'default'); }).join(''));
        updateScrollButtons($section);
    }

    function updateScrollButtons($section) {
        var track = $section.find('.rh-track')[0];
        if (!track) return;
        var $left = $section.find('.rh-scroll-left');
        var $right = $section.find('.rh-scroll-right');
        $left.prop('disabled', track.scrollLeft <= 4);
        $right.prop('disabled', track.scrollLeft >= track.scrollWidth - track.clientWidth - 4);
    }

    function bindCarouselControls() {
        $('.rh-section').each(function () {
            var $section = $(this);
            var track = $section.find('.rh-track')[0];
            if (!track) return;

            $section.find('.rh-scroll-left').on('click', function () {
                track.scrollBy({ left: -track.clientWidth * 0.6, behavior: 'smooth' });
            });
            $section.find('.rh-scroll-right').on('click', function () {
                track.scrollBy({ left: track.clientWidth * 0.6, behavior: 'smooth' });
            });
            track.addEventListener('scroll', function () { updateScrollButtons($section); }, { passive: true });
            window.addEventListener('resize', function () { updateScrollButtons($section); });
        });
    }

    function render() {
        var filtered = filteredResources();

        renderTabs();
        renderCategories();
        $('#rh-results-count').text(filtered.length + (filtered.length === 1 ? ' RESULT' : ' RESULTS'));

        if (!filtered.length) {
            $('#rh-empty').show();
            $('#rh-recent').hide();
        } else {
            $('#rh-empty').hide();
            renderRecent(filtered);
        }

        renderCarousel('blogs', filtered);
        renderCarousel('case-studies', filtered);
        renderCarousel('articles', filtered);

        $('#rh-footer-blogs-count').text(byType('blogs').length);
        $('#rh-footer-cs-count').text(byType('case-studies').length);
        $('#rh-footer-articles-count').text(byType('articles').length);
        $('#rh-stat-total').text(RESOURCES.length);
        $('#rh-stat-current').text(filtered.length);
        $('#rh-stat-categories').text(allCategories().length);
    }

    function applyHashTab() {
        var hash = (window.location.hash || '').replace('#', '');
        var valid = TABS.some(function (t) { return t.id === hash; });
        if (valid) state.tab = hash;
    }

    $(function () {
        if (!$('.resources-hub').length) return;

        applyHashTab();
        $(window).on('hashchange', function () {
            applyHashTab();
            render();
        });
        renderHero();
        render();
        bindCarouselControls();

        $('#rh-search-input').on('input', function () {
            state.search = $(this).val();
            $('#rh-search-clear').toggle(!!state.search);
            render();
        });

        $('#rh-search-clear').on('click', function () {
            state.search = '';
            $('#rh-search-input').val('');
            $(this).hide();
            render();
        });

        $('#rh-empty-clear').on('click', function () {
            state.search = '';
            $('#rh-search-input').val('');
            $('#rh-search-clear').hide();
            render();
        });

        $('.rh-footer-tab-link').on('click', function () {
            state.tab = $(this).data('tab');
            render();
        });

        $('.rh-footer-cat-link').on('click', function () {
            var cat = $(this).data('cat');
            state.tab = 'all';
            state.categories = [cat];
            render();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        $('.rh-clear-filters').on('click', function () {
            state.categories = [];
            state.search = '';
            $('#rh-search-input').val('');
            $('#rh-search-clear').hide();
            render();
        });

        $('.rh-back-top').on('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
})();
