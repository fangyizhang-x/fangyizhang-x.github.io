---
layout: page
permalink: /teaching/icte4005-26s2/
title: 2026 Semester 2 ICTE4005 Student Projects
description: Student project showcase for the 2026 Semester 2 delivery of ICTE4005 - Industrial Automation and Robotics
nav: false
---

## ICTE4005 - Industrial Automation and Robotics

This page presents selected final case study projects from the **2026 Semester 2** delivery of [ICTE4005: Industrial Automation and Robotics](https://handbook.curtin.edu.au/units/unit-ug-industrial-automation-and-robotics--icte4005v1), showcasing projects whose team members agreed to share their work publicly (not all projects from the cohort are listed).

These Industrial Automation and Robotics case study projects demonstrate the translation of foundational concepts from lectures and hands-on laboratories into working mock automation systems. Working in teams, students selected a real-world industrial automation scenario, analysed system requirements and engineering trade-offs using knowledge from within and beyond the unit, designed an automation solution with scientific justification, and validated their design on hardware—integrating key topics including sensing, actuation, communications, state estimation, feedback control, human-machine interaction, safety, and emerging Industry 4.0 and AI techniques.

*We acknowledge the dedication, technical innovation, and professional engagement demonstrated by the entire cohort.*

<br>

### Project 1 - Central Processing of User Input and Environmental Sensing to Control an Autonomous Robot Delivery Assistant for Hospital Wards
- **Students:** Joe Money, Iszak Milentis, Liam Elgueta, Sean Morgan
- **Brief Summary:** In care facilities, clinical staff spend a significant amount of their shift in transit collecting and delivering medication, meals, and linen. This consistent logistics workload reduces the time nurses can dedicate to the direct and personal care of their patients. This study aims to create a robot assistant that can take in requests, collect requested items, and deliver them to patient rooms on its designated ward to reduce staff transit times. The proposed system utilizes a four-node architecture separated into three operational sections; environmental sensing, user input processing, and robot mobility. Ten engineering challenges were identified, the strict mandates of maintaining patient privacy and statutory regulations, managing the large architecture required to fully integrate into hospital infrastructure, and reducing the total resource load of the system when deployed in a large facility. To validate the design, a four-node bench prototype was implemented, linking separate Arduino microcontrollers over a wired Inter-Integrated Circuit bus, with the robot node integrated through a wireless infrared link. Experimental testing showed that key features of the complete system functioned reliably, like the compression of multi-room occupancy data into a single byte, allowing the efficient transmission of room status over shared data lines. This work contributes a modular and scalable system with privacy preserving edge sensors for hospital wards; a secure, prioritizing, sorting and queueing station for user input and delivery routing; hospital compliant wired and wireless communication system; a safe and reliable autonomous robot capable of integrating into existing healthcare infrastructure.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/1XqOYTMPpeE" title="Project 1 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 2 - Industrial Automated Firewatch
- **Students:** Saf Flatters, Annabelle Lewkowski, Devlin MacGilp
- **Brief Summary:** Hot work on multi-level industrial plant creates a difficult fire-watch problem: sparks and molten material can travel through gratings and openings and ignite fires outside the immediate work area, requiring personnel to continuously monitor multiple locations. This paper investigates whether this repetitive but safety-critical task can be partially automated using an Industrial Automated Firewatch (IAF) system. The proposed system uses a Sense-Plan-Act architecture combining RGB computer vision and thermal sensing for fire detection and verification, Mission Control for autonomous decision-making, and a two-axis robotic system for targeting and suppression. Key engineering challenges include distinguishing fires from normal hot-work activity, combining uncertain sensor measurements, estimating the physical location of a detected fire, accurately targeting suppression, and maintaining safe operation in an industrial environment. Solutions investigated include multimodal fire detection, Bayesian state estimation, RGB-D depth sensing and closed-loop pan tilt control. A functional prototype was developed using three Arduino microcontrollers, computer vision fire detection, an IR thermal sensor and two servo-controlled pan and tilt motors. Testing demonstrated the complete autonomous sequence from monitoring and fire detection through verification, targeting, alarm and simulated suppression. The prototype also exposed practical limitations in visual fire detection, rapid targeting movements and communication timing, demonstrating the gap between a successful autonomous sequence and a system capable of reliably replacing a human fire watcher in an industrial environment.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/rsI4dbQkOUI" title="Project 2 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

- **Code:** [GitHub Repository](https://github.com/data-meets-daylight/industrial-automation-firewatch/tree/main)

<br>

### Project 3 - Smart Greenhouse
- **Students:** Sebastian Wiseman, Jeremy Loh, Shannon Tanya, Nagarjun Kokkerchedu
- **Brief Summary:** The frequent occurrence of forest and land fires in Indonesia poses a threat to the ecosystem and residents and highlights the importance of automated systems for logging dry land conditions. To address this need, we designed a distributed greenhouse monitoring system to detect soil water level and soil moisture through interconnected sensor and actuator modules. Our conceptual design tackles a range of critical engineering problems such as sensor faults, measurement noise, unstable control, unreliable communication, inefficient power use, and optimal sensor placement. We compared proposed solutions with regard to cost, reliability, responsiveness, and ease of implementation. We built a laboratory prototype consisting of four Arduino Uno nodes, each simulating soil moisture with a potentiometer, sensing water level with an ultrasonic sensor, communicating with each other via Inter-Integrated Circuit, detecting faults with software, filtering the sensor signals, controlling the actuators with hysteresis, and detecting rapid changes. Our laboratory implementation resulted in potentiometer readings varying by about two ADC counts, the ultrasonic sensor responding well to continuous measurements and indicating a need for calibration and good electrical contacts and using LEDs to simulate actuators at a low cost, albeit only in the laboratory. Our prototype integrated sensing, communication, and control; in the future, our laboratory implementation can evolve into a more flexible and robust system suitable for applications like soil moisture and fire risk monitoring.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/OueR4aIsE7w" title="Project 3 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 4 - Distributed Sensing and Control for a Ventilation System in an Underground Mine
- **Students:** Sudhan Shrestha, Cameron Giles, Lohan Wickramasinghe
- **Brief Summary:** Mine workers face exposure to gases that are colorless, odorless, poisonous, and explosive on a routine basis. Approximately 40–50% of a mine's energy consumption is attributed to the ventilation systems that keep the gases at safe levels. This report proposes a novel automated ventilation system that utilizes mobile and stationary gas detectors, personnel and vehicle tracking systems, real-time monitoring of the environment, and fan operational status assessment. Local controllers modify the speed of a fan in real-time based on readings taken from the gas detectors, while a SCADA system provides a centralized view of the entire mining area and oversees communication between all of the local systems. There are four significant issues to be addressed: long-term drift of the gas sensor readings, unreliable radio connections in tunnel systems, detection of failing fans, and the safe operation of fans while not having complete sensor data available. Solutions to these issues are found in previous studies in the literature. A prototype system consisting of three nodes has been constructed to validate the functional performance of the sensing, control, and alarm systems; however, the performance of the corresponding full-scale systems has not yet been validated in an underground mine.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/N06NWhSg_GA" title="Project 4 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

- **Code:** [GitHub Repository](https://github.com/SudhanShrestha23/ICTE4005-Assignment-Source-Code)

<br>

### Project 5 - Distributed Sensing and Control for a Mobile Recyclable Container Sorting Station
- **Students:** Omar Mekled, Eugene Lagdon
- **Brief Summary:** Container deposit schemes in Western Australia now take back more than a billion beverage containers a year, and each one of them has to be counted, checked for eligibility and sorted by material before it can be recycled. A large part of this sorting is still done by hand, which is slow and puts workers at risk of cuts and hazardous materials. This paper presents the design of a mobile sorting station that reproduces the sorting chain of a fixed facility on a trailer: nine modules connected by a wired CAN fieldbus to read, identify, measure and divert each container. An operator terminal supervises the station over a wireless link, and a hard-wired interlock stops the moving parts if the access door is opened or emergency button is pressed. Six engineering challenges were identified from the design and solutions were developed for the three that determine whether the system works, which are classifying containers when the sensors are blind or disagree with each other, synchronising the movement of the belt with the diversion of the container, and making sure the station stops safely. Two options were compared for each challenge and one was selected: weighted multi-sensor fusion with a rejection rule for classification, tracking of each item by belt travel for diversion, and a dual-channel hard-wired safety relay for the stop function. A two node Arduino prototype using an ultrasonic presence sensor, a reflective optical sensor, a stepper driven belt and two servo gates was built to demonstrate the detection, classification and diversion cycle. Furthermore, the system can keep a count of items on an operator console and a link-loss watchdog that stops the belt within one second. The prototype showed where the sensing and timing assumptions of the design hold up at a small scale and where a full-scale build would need encoder feedback and a hard-wired stop.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/XqvX_sop4Sg" title="Project 5 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 6 - Battery Detection and Defence in a Recycling Plant
- **Students:** Vishaal Chopra, Jay Nicholson, Callum Strahan
- **Brief Summary:** Batteries entering waste processing equipment can create a fire risk and require removal before reaching downstream machinery. This report proposes an automated system that combines object profiling, battery detection, thermal monitoring and a conveyor-mounted ejector. A line controller associates sensor results with individual objects and coordinates their transfer into quarantine, supported by an independent safety controller and an operator monitoring system. The engineering analysis considers the difficulties of detecting batteries, maintaining object position and coordinating modules under changing operating conditions. Open-loop timing is compared with measured position feedback, while centralised control is compared with local execution under master supervision. Calibration drift and late detection of cells in heating are addressed by auto-calibration during gaps in the material flow and combining thermal imaging with off-gassing sensing. A three-controller prototype was developed to investigate detection, conveyor movement, ejection and fault handling using magnetic pucks as defect targets. The prototype demonstrated the control sequence, but sensor limitations and communication faults affected operation. The width of the ejector’s end-effector also allowed successful removal despite position variation. The work establishes a basis for system integration and identifies the feedback and testing needed before industrial detection and removal performance can be assessed.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/4WwwuAdvcQY" title="Project 6 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 7 - Distributed Pellet Transfer and Interpass-Temperature Monitoring for a Large-format Extruder
- **Students:** Boaz Cudmore, Daniel Couldridge
- **Brief Summary:** Large-format polymer extrusion in additive manufacturing enables the fabrication of components beyond the scale of conventional filament-based additive manufacturing, but requires coordinated material delivery and monitoring to establish reliable operation. This report presents a conceptual intelligent automated material distribution IAR system comprising a centralised pellet reservoir with drying for material control, combined with decentralised temperature sensing and filtering for adjustments in material deposition output parameters. Key engineering challenges encountered include establishing reliable inter-subsystem communication, sensor measurement accuracy and edge-case scenarios. These were addressed through sensor filtering, communication protocols and parameter tuning. A small-scale prototype was built to represent the proposed architecture, where it was tested and evaluated in its ability to solve the engineering challenges in a controlled environment. The tests assess sensor performance, communication reliability and system recovery behaviour. The results were taken with nuance, where both the capabilities and limitations in the prototype were identified. Communication failure was able to be detected in 477 ms, while using a very lightweight detection algorithm. Sensor accuracies were found to differ by roughly 1% indicating good performance. Temperature fluctuated by around 0.03 °C for precise monitoring, and a material distribution rate of 100% was achieved within the tests. This work demonstrates a prototype-level approach to integrating an automated material distribution system with temperature monitoring for dynamic parameter adjustment, providing a basis for further development in large-format polymer extrusion applications.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/Fyzin7OhYqk" title="Project 7 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 8 - Automated Climate Control for an Underground Vanilla Grow Room Using Distributed Nodes
- **Students:** Patrick Torres, Chris Rutland, Billy England, Mark Grdosic
- **Brief Summary:** Australia imports a large amount of vanilla because the crops' growing conditions only naturally occur in the tropics. This paper presents a distributed climate-monitoring and control system that enables vanilla to be grown underground. A master node (A0) polls a climate node (A1) for temperature and humidity and an environment node (A2) for light and soil moisture, then writes commands to the actuator node (A3), which controls the dehumidifier, heat lamp, water pump, and grow light, over a shared RS-485 bus using the Modbus RTU protocol. Five engineering challenges were addressed. Distributing sensors in the grow room monitors variation in conditions. A communication watchdog solved the single point of failure challenge. Absent data being read as zero was fixed by validating node responses by resetting communication values to the 16-bit integer limit per communication cycle. System security over the LAN was solved through network segmentation with default-deny filtering, and an automatic transition between seasons accommodates vanilla’s growth seasons. A four-node bench prototype switched on the heat lamp, dehumidifier, water pump and grow light whenever readings left their ideal ranges, within the 20 seconds criterion in all 10 trials per actuator, with a slowest response of 8.1 seconds. The prototype confirms the design responds within 20 seconds.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/7BSXPtiQy9s" title="Project 8 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 9 - Distributed Automation System for Smart Parking
- **Students:** Zayaan Akkas, Eric Liew, Syed Mashood
- **Brief Summary:** Parking congestion and space are important factors and common challenges typically faced in venues with high traffic. These parking systems may not contain real time information on each of the parking bays, leading to unnecessary movement of vehicles and inefficiency. This project proposes a smart parking system using three interconnected Arduino Uno microcontrollers to coordinate vehicle entry and exit and monitor parking bays. The system will use ultrasonic sensors, servo-operated barriers, light emitting diodes (LED) for visual indication, light-dependent resistor, and incorporate the Inter-Integrated Circuit (I2C) protocol for communication between the Arduinos. Eight engineering challenges were identified, and four were treated in detail: entrance ultrasonic sensor placement, microcontroller processor freezing and I2C bus desynchronisation, environmental optical interference in departure validation and ultrasonic sensor noise susceptibility. For each challenge, two options are compared against each other through selected criteria, and one option is selected: overhead downward mount; non-blocking millis() finite state machine; modulated infrared detection; and Kalman filtering. The prototype was designed to coordinate vehicle entry and exit, parking bay occupancy monitoring, and capacity control to prevent additional vehicles from entering when the parking facility reaches maximum capacity. Overall, this work presents a smart parking system design with an evaluation of engineering solutions.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/lh3hgiwXOwc" title="Project 9 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>
