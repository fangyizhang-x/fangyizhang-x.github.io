---
layout: page
permalink: /teaching/icte5005-26s2/
title: 2026 Semester 2 ICTE5005 Student Projects
description: Student project showcase for the 2026 Semester 2 delivery of ICTE5005 - Industrial Automation and Robotics
nav: false
---

## ICTE5005 - Industrial Automation and Robotics

This page presents selected final projects from the **2026 Semester 2** delivery of [ICTE5005: Industrial Automation and Robotics](https://handbook.curtin.edu.au/units/unit-pg-industrial-automation-and-robotics--icte5005v1), showcasing projects whose team members agreed to share their work publicly (not all projects from the cohort are listed).

These Industrial Automation and Robotics projects demonstrate the translation of core concepts from lectures and hands-on laboratories into working mock automation systems. Working in teams, students selected a real-world industrial automation scenario, analysed the problem and engineering trade-offs using knowledge from within and beyond the unit, designed a scientifically justified automation solution, and demonstrated a working prototype—applying key topics including sensing, actuation, data transmission, state estimation, feedback control, human-machine interaction, safety, and emerging Industry 4.0 and AI techniques.

*We acknowledge the dedication, technical innovation, and professional engagement demonstrated by the entire cohort.*

<br>

### Project 1 - Parcel Sorting System
- **Students:** Sing Yuan Lee, Yidan Yu, Charmaine Chai Nie Tan, Oruche Izuchukwu Chinedum
- **Brief Summary:** Electronic commerce distribution centers must route growing volumes of parcels of varying size, Smaller and overflow operations is still done by hand, which produces delays, routing errors, congestion, and manual handling injury. This report presents a conceptual design and a working prototype of a distributed modular architecture, automated size-based parcel sorting system validated by a four-node network. The first measures each parcel as it descends into an inclined runway and classifies it as small or large. The second drives a servo diverter that routes it into the matching bin. The third monitors the occupancy of both bins. The fourth sequences the cycle, polls the others, and presents system state to an operator. The principal engineering challenges are ultrasonic measurement error on irregular parcel surfaces, variable sliding velocity that decouples detection from diversion, communication reliability across a shared bus, bin fill estimation under uneven stacking, and fail-safe behavior when a bin fills or a node stops responding. The proposed industrial solutions include vision-based dimensioning, position-triggered diverter control, a controller area network in place of the prototype bus, multi-point bin sensing with filtering, and an independent safety controller. Over 60 runs the prototype classified and routed 83 percent of parcels correctly, reaching 100 percent on large parcels and 70 percent on the smallest. The primary contribution of this work is a partitioned control structure that makes interlocking on measurement validity, destination availability and communication health explicit, with an assessment of the changes a full-scale installation would require.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/oUPgsnh2Yhg" title="Project 1 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

- **Code:** [GitHub Repository](https://github.com/charmainetcn-art/group1_ICTE5005_ParcelSortingSystem)

<br>

### Project 2 - Smart Classroom Energy Management System
- **Students:** Chee Hin Lim, Chuyi Peng, Wan Jing Lau
- **Brief Summary:** University classrooms can waste energy when lighting and heating, ventilation and air-conditioning (HVAC) operate without responding to occupancy or environmental conditions. This project proposes a distributed energy-management system integrating occupancy, temperature and daylight sensing with supervisory control, lighting, HVAC, motorised blinds and building monitoring. Key engineering challenges include temperature-measurement accuracy, false vacancy detection, occupancy-timeout selection and unstable switching near daylight thresholds. Proposed solutions compare temperature-sensing methods, single-sensor and multi-sensor occupancy detection, fixed and adaptive timeouts, and hysteresis against filtering-based control. A three-Arduino prototype demonstrates selected functions through an Inter-Integrated Circuit (I²C) network. Simulated temperature and people-count inputs support controlled testing, while LEDs and a servo represent classroom services. Reported observations include 40 correct people-count updates, lighting-state retention within the hysteresis deadband, vacancy-based lighting suppression and communication-failure detection. These results support the demonstrated control and communication functions but do not establish classroom comfort or electrical energy savings. The work identifies the calibrated sensing, equipment feedback and classroom evaluation required to progress from a laboratory demonstration to practical deployment.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/ty39LiTae5I" title="Project 2 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 3 - Arduino-Based Object Detection and Sorting System
- **Students:** Gul Ahmed Khan, Durga Mahesh Muthinti
- **Brief Summary:** This project explores an Arduino-based object detection and sorting mechanism for an industrial automation scenario. The prototype uses an ultrasonic sensor to detect an object and an Arduino controller to coordinate the system response. A servo motor is used as an actuator, while the team also developed a buzzer alert circuit as part of the system work. The design demonstrates how sensing, control logic and physical actuation can be combined in a small-scale automation prototype. During development, the team encountered practical integration and troubleshooting challenges, including wiring and output-response issues and combining separate Arduino code without duplicate setup() and loop() definitions. These problems were addressed through circuit checks and code revisions. The demonstration video presents the hardware, explains the intended operating sequence and discusses limitations and possible future improvements. The prototype illustrates the basic concept of detecting an object and triggering a controlled response; it should not be interpreted as proof of a fully validated industrial sorting system. Further work could improve mechanical reliability, test repeatability and extend the control logic for more object types. An AI-based enhancement is discussed as a possible future direction rather than as a feature implemented in the current prototype.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/vtyFh_g2brw" title="Project 3 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 4 - Distributed Water Level Control System
- **Students:** Thai Binh Trinh, Thanh Dat Nguyen
- **Brief Summary:** Water storage for a small facility needs a filling controller that responds to changing demand and makes its operating state clear to the operator. This report proposes a distributed water-level control system and examines it using a two-node Arduino prototype. A sensing node estimates the level from ultrasonic distance measurements, while a local actuator node decides whether to allow filling. The report analyses six engineering challenges, covering measurement quality, switching stability, unreliable information, operator timing, motor power, and communication. Five are addressed through comparisons of feasible alternatives against criteria relevant to the application. The selected approach combines hysteresis, a stop request when information becomes invalid or stale, an elapsed-time operating pause, and a proposed protected motor interface. The prototype represents the pump request with a positional servo. Qualitative observations covered level changes, actuator responses, button operation, invalid input, recovery, and overflow. A temporary pause followed by automatic resumption was observed. Reference readings, trial counts, and timing traces were not recorded in this account, so accuracy, response time, and repeatability remain unquantified. Motor interfacing and sensor protection remain priorities for deployment. The work connects the application requirements to local control decisions and identifies the evidence still needed before operating a real pump.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/XimzNpdTbcU" title="Project 4 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 5 - Automated Package Sorting & Delivery System
- **Students:** Dhiran Karki, Nicolás Belles, Karishma Kumari, Ayush Neupane
- **Brief Summary:** Manual inspection and handling at the end of a packaging line is slow, repetitive and prone to error. This project presents an end-of-line package handling cell for smart logistics, designed as an Industry 4.0 system and demonstrated with a four-node benchtop prototype built on Arduino Uno boards. The full-scale design uses eleven modules: height and barcode inspection, a swing-arm diverter, a VFD-driven conveyor, a pick-point photo-eye, a vision-guided robot arm, a packing-area sensor, a line PLC, an HMI and a hard-wired safety circuit that stops the moving machinery independently of the PLC. In the prototype, an HC-SR04 ultrasonic sensor mounted above the belt measures each package's height, and a servo diverter rejects any package taller than 5 cm. The inspection node passes accepted packages to the conveyor node over a UART link, and the belt stops when a package reaches the pick point. A joystick-controlled robotic arm then transfers the package to the packing area, where a fourth node confirms its arrival on a display. Key engineering challenges included ultrasonic echo jitter causing false rejections, for which a moving-average filter was selected, and servo current spikes disturbing the shared ground. The prototype showed the inspection and conveyor stages working together; linking the arm and packing nodes and automating the arm are the next steps.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/NMB6UskPHYM" title="Project 5 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 6 - Distributed Smart Parking and Predictive Guidance
- **Students:** Muhammad Ammar, Jaskirat Singh, Muhammad Farhan Rahman, Md Sakib Shahriar
- **Brief Summary:** This project examines a distributed parking system for a university campus. Each of three parking zones uses an Arduino, ultrasonic sensors and a servo barrier to detect occupied spaces and control access. A fourth Arduino collects the zone counts over I²C and shows them on an LCD. It also sends the counts by USB serial to a Python application. The application stores recent occupancy states, loads a trained Random Forest model and recommends a zone using predicted availability and current free-space counts. The main design challenges include reliable vehicle detection, communication faults, power interruptions, limited historical data and the difference between binary occupancy and two-space zone counts. We tested the prediction approach using a synthetic dataset with 972,864 zone-time records. The final model achieved 88.24% accuracy and 75.12% F1 score, while a simple persistence baseline achieved 88.31% and 75.66%. During the bench demonstration, the program received live counts, displayed zone recommendations and gave a warning when all zones were full. Intermittent USB disconnections were also observed during barrier operation. The work demonstrates an integrated sensing and guidance prototype, while showing that real parking data and more reliable hardware are needed before real-world use.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/VFeclYale9M" title="Project 6 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 7 - Condition-Qualified Pharmaceutical Cleanroom Material Airlock
- **Students:** Colombapatabendige Prashantha Devmilana Fernando, Chirani Dewma Kotalawala
- **Brief Summary:** Transferring materials from a Grade C preparation area to a Grade B pharmaceutical cleanroom requires carefully controlled material admission and environmental recovery processes to avoid contamination. This paper presents a condition-qualified material airlock concept comprising six automated modules for material admission, door controls, environmental monitoring, interlocking and supervisory sequencing. Six major engineering challenges were identified: door and lock verification, pressure-cascade disturbances, ventilation degradation, differential-pressure measurement uncertainty, communication integrity and safe restart. Three high-priority challenges were investigated using comparative design analysis and specific implementation: separately qualifying door-closed and lock-engaged feedback, establishing recovery dwell using qualification procedures plus live environmental checks, and implementing an interlock function independent of supervisory communications. A two-Arduino prototype was constructed to investigate the control logic using servo-driven doors, ultrasonic material detection, pushbutton verification, simulated pressure inputs and Inter-Integrated Circuit (I²C) communication. All ten normal transfer trials completed in 20.9–24.6 seconds (mean 22.8 s). Invalid Grade C barrier feedback prevented Grade B release in four of four trials, and communication interruptions caused latched faults in four of four trials. Interrupted simulated recovery also reset its qualification timer as designed. These findings demonstrate the viability of the coordinated sequencing and fault inhibition strategy in the prototype, but do not confirm cleanroom performance or industrial safety integrity. The contribution is a validated control concept that employs conditional clean-side release rather than actuator commands or elapsed time to govern process flows.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/DLVVPOvFM7g" title="Project 7 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 8 - Smart Multi-Bay Parking and Traffic Guidance System
- **Students:** Beena Shrestha, Puja Singh, Arjan Rayamajhi, Ziheng Wang
- **Brief Summary:** Drivers searching for a free space in a multi-bay car park lose time and add to congestion, yet many car parks show only a total count at the entrance. Bay-level monitoring could show drivers where spaces are. This paper presents a distributed industrial automation and robotics (IAR) design in which ultrasonic sensors at each bay report to zone controllers, which send bay states to a central hub that calculates free spaces and drives guidance signs and a full-lot alert, with entry and exit gates that also count vehicles as a cross-check. Ten engineering challenges are identified, including missed echoes, sensor failures that appear as empty bays, threshold sensitivity, scan delays and bus limits. For six of them, two options are compared against stated criteria, and the selected solutions are a median filter, a consecutive-timeout fault state, per-bay baselines, zoned scanning and an RS-485 backbone. A four-node Arduino prototype (bay, entry, exit and hub) linked by the Inter-Integrated Circuit (I2C) bus was tested with a mobile phone as the vehicle. The bay node reported all four occupancy states correctly with echo timeouts of 0.4% and 0.2%, the hub blocked entry when both bays were occupied, and the exit node counted all three test passes. However, the hold-last-value filter hid a sensor failure by showing a bay as free at 999 cm. The work contributes a fault-aware design for bay-level parking guidance, compared solutions for six challenges, and prototype evidence of where hold-last-value filtering fails.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/khmJn_dHALo" title="Project 8 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 9 - Design and Prototype Evaluation of a Distributed Automated Car Wash System
- **Students:** Md Ashraful Islam Chowdhury, Javed Iqbal Protik, Md Abu Saif
- **Brief Summary:** Automating commercial vehicle washing requires coordinated sensing, vehicle access and process control to maintain the correct operating sequence and manage water and chemical use. This paper presents a distributed car wash architecture organised into eight functional modules covering vehicle detection, package selection, entry control, positioning, wash sequencing, actuation, exit control and supervisory interaction. Eight engineering challenges were identified, with detailed evaluation focused on vehicle detection, controller communication, functional safety and water with chemical delivery. The selected solutions for the full scale design includes industrial ultrasonic sensing, networked programmable logic controllers, independent safety functions with closed loop flow and chemical dosing control. A laboratory prototype implemented the principal sequence using three Arduino Uno controllers connected through an inter integrated circuit (I²C) bus. A 595.4 s recording captured 17 complete cycles across Basic, Standard and Premium packages. Successful communication was reported for all 10865 retained bus transactions. The mean status read durations were 1.691 ms and 3.063 ms for the entry and wash controllers respectively. Package acknowledgement to observed wash controller acceptance averaged 63.4 ms. Recorded state transitions and output commands followed the expected wash sequence. The work contributes a modular architecture supported by measured controller coordination at laboratory scale and justified engineering choices for further industrial development.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/3nszqyzupT4" title="Project 9 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 10 - Automated Industrial Loading-Bay Access Gate
- **Students:** Choki Wangmo, Mohammad Musharaf Shaikh, Devara Shashank
- **Brief Summary:** Managing vehicle movement around loading bays is important for reducing workplace traffic risks (Safe Work Australia 2021). This project presents a small-scale automated loading-bay gate using three Arduino Uno boards. Arduino 1 detects an approaching object, while Arduino 2 uses an HC-SR04 ultrasonic sensor to check bay occupancy and a push button to simulate an obstruction. Both sensing boards communicate with Arduino 3 through I²C, a short-range communication method with limitations in industrial environments (Sládek et al. 2025). Arduino 3 controls a servo barrier (Arduino 2024), red and green LEDs, and a buzzer. The gate opens only when an object is detected, the bay is free, the path is clear, and messages are valid. Prototype observations showed expected gate responses and communication-fault warnings. However, missing ultrasonic echoes can incorrectly indicate a free bay, while the controller's 1.5-second polling delay limits responsiveness. Further safety improvements are necessary for industrial use.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/J9UYYJbFLOw" title="Project 10 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

- **Code:** [GitHub Repository](https://github.com/chokiw44-pixel/robotic_automation_assignment_group_13)

<br>

### Project 11 - Distributed Monitoring and Door Control for a Cold Room
- **Students:** Ashutosh Sati, Neel Goyani, Rouful Alam
- **Brief Summary:** A cold-room door must allow access without remaining open unnecessarily, while automatic closing must not endanger people or goods. This report proposes a distributed door-control system for a representative chilled-storage room. Its conceptual design separates temperature sensing, doorway protection, operator requests, communication, supervision, actuation, status reporting and independent protection. Eight engineering challenges are identified, with four solution comparisons covering temperature measurement, obstruction detection, communication and control logic. The proposed industrial choices are a four-wire resistance temperature detector, monitored optical protection, an RS-485 data link and a finite-state controller. A three-Arduino prototype demonstrates a simplified version using an LM35, ultrasonic sensor, buttons, servo, display and buzzer. The Serial readings show temperature and distance reporting, blocked-door status with an open servo command, alarm activation, and subsequent waiting and closing states after clearance. We also reported basic operation after addressing initial sensing and startup problems. These observations do not establish calibrated accuracy, repeatability or physical stopping performance. Testing showed two weaknesses: Node 2 reuses its last good distance reading, and the controller can leave a fault without a Reset press. The contribution is a justified system concept linked to observable prototype behaviour, with a clear account of the changes and tests needed before industrial deployment.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/DMd90bJP644" title="Project 11 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 12 - Human-Aware Collaborative Robot Arm: Distributed Proximity Detection and Safety Response
- **Students:** Melina Loos, Kalana Withanage, Ann Gunasekara
- **Brief Summary:** The collaborative robots reduce reliance on traditional guarding in industrial cells, which means that the robot must detect nearby people and take action before hazardous contact. This report presents a conceptual distributed design consisting of 3 nodes: a sensing node that classifies human proximity into three states (CLEAR, CAUTION or DANGER); a safety node that integrates this classification with operator overrides and node health; and a robot controller that controls the robot behaviour based on the safety node. A prototype was built using Arduino boards to demonstrate the design. Eight engineering challenges were identified and solutions were identified for six of them, covering reliable detection, sensor coverage, servo power, response latency, inter-node communication, and shoulder torque. During prototype testing the external power supply to the servos and the metal-geared servo replacement addressed the jitter, controller resets, and shoulder sag observed. The prototype operated at normal speed in CLEAR, at a slower speed in CAUTION and stopped in DANGER and on operator override. Loss of communication was handled using a timeout configured to 500ms. The sensors, software, and zone thresholds used by the prototype are not safety rated. End-to-End operation of the system was not measured. The contribution is a defense of a fail-safe architecture combining sensing, arbitration, and motion-control with an honest assessment of what a low-cost prototype might demonstrate, and what safety measurements are required in real deployment.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/YEGisBUsoK4" title="Project 12 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 13 - Automated Waste Sorting System
- **Students:** Dev Vaghani, Kenil Kikani, Prachi Radadiya, Vidhi Ka Patel
- **Brief Summary:** Manual separation of waste is labour-intensive and can produce inconsistent sorting. This report presents a modular automated waste sorting and bin monitoring prototype based on four Arduino Uno R3 controllers. The proposed process detects an arriving object using an infrared entry sensor, opens a servo-operated gate, estimates object size from an HC-SR04 ultrasonic distance reading, directs the object towards a designated small or big bin using a second servo, and estimates the fullness of both bins with two further ultrasonic sensors. Red and green light-emitting diodes provide local status indication. The design separates sensing, classification, routing and monitoring so that each module can be implemented and evaluated independently. Engineering challenges include reliable infrared detection, the limitations of distance-based size classification, actuator timing, communication between controllers, ultrasonic interference, and safe power distribution. Candidate solutions are compared using accuracy, complexity, cost and reliability. Available program listings specify a 20 cm classification threshold, a 40 cm no-object threshold and an 80% bin-full threshold. Yet, no validated multi-node time measurements or integrated system tests were included in the evaluation, which distinguishes between those results dependent on code and those requiring a physical test. The primary contribution is a reproducible design of the four-module prototype and an approach to implementation.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/6kPA_-4GK2Y" title="Project 13 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 14 - Distributed Sensing and Feedback for an Elbow Rehabilitation Monitor
- **Students:** Tajkamal Singh, Muniba Ali
- **Brief Summary:** Home rehabilitation needs movement feedback when no therapist is present. This project built a two-node wearable elbow-rehabilitation monitor. Node 1 (Arduino Uno and MPU6050 on the forearm) estimates forearm angle, counts repetitions and assigns a grade; Node 2 (second Arduino Uno, 1602A LCD, LEDs, buzzer) presents the feedback. Six engineering challenges were identified: IMU axis alignment, forearm tilt versus elbow angle, sensor noise and drift, serial-link loss with stale feedback, fixed grading thresholds, and wearable power and data privacy. Three were developed with two options each and one selected: a one-off axis-and-sign calibration, exercise-relative forearm reporting with a two-IMU upgrade path, and a 1.5 s timeout with a LINK LOST state; the other three are documented with proposed directions. The prototype recorded 217 stationary samples (4.567 s) with a filtered-angle standard deviation of 0.054°, and two repetitions (ROM 30.3° and 31.7°, both graded S). Movement values are preliminary because gyro and accelerometer estimates disagreed, and Node 2 states were shown with injected messages. The contribution is a benchtop implementation with an initial data-based evaluation, not a clinically validated device.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/qScr42zXiXQ" title="Project 14 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 15 - Distributed Vibration and Acoustic Condition Monitoring for Predictive Maintenance of a Rotating Machine
- **Students:** Jimeet Shah, Hriday Banerjee, Ali Alniyadi
- **Brief Summary:** Unplanned failure of rotating machines such as pumps, fans and conveyor drives halts production, yet early faults show up as changes in vibration and sound well before breakdown. This paper presents a conceptual distributed condition-monitoring system in which a vibration module and an acoustic module each judge the machine locally and a supervising module combines their findings into one alert. The design has eight modules covering sensing, drive, power, alerting, supervision and reporting. Eight engineering challenges are identified, among them limited vibration bandwidth, speed-dependent healthy vibration, ambient noise, silent node failure, bus reach and supply sag. Four are developed: per-speed vibration baselines, adaptive acoustic limits with persistence, tiered confirmation across sensors, and a reply counter that makes a missing node visible. A three-node Arduino prototype with a direct-current (DC) motor, a gyroscope and accelerometer, and a sound sensor was built, with a paper tab on the shaft as a stand-in fault. Healthy gyro readings of 1.5 to 2.7 °/s rose to as much as 242 °/s against a limit of 3 °/s, and healthy sound levels up to 61 rose to between 81 and 135 against a limit of 70. The prototype also showed that fixed limits leave little margin, that status flickers within a fault, and, from its code, that a missing node would be reported as healthy. The work contributes a module-level design, a criteria-based comparison of options for four critical challenges, and bench evidence that bounds how far a low-cost prototype supports them.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/92TqYTujIhw" title="Project 15 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 16 - Real-time Patient Fall Detection and Monitoring System in Hospital Environment
- **Students:** Son Tung Nguyen, Birat Siku, Narendra Madiadipoera, Aghilen Singaravaloo
- **Brief Summary:** Falls among hospitalised patients are a leading cause of in-hospital injury, and delayed detection can worsen outcomes. This project presents a low-cost, multi-node Patient Fall Detection and Monitoring System that detects a patient fall from a hospital bed and alerts nursing staff in real time. The system is built from four Arduino microcontrollers communicating over serial (RX/TX). Node 1 is a wearable unit with an MPU6050 accelerometer/gyroscope that detects a fall and transmits a confirmed-fall signal to the main controller. Node 2 uses three ultrasonic sensors, one above the bed and one on each side at floor level, to determine whether the patient is on the bed or has left it, and reports a “patient not on bed” status to the main controller. Node 3 merges the two inputs and triggers an alert only when both conditions are met, thus decreasing false alarms from either sensor alone (sudden wearable movement while the patient is still in bed or patient leaving the bed normally). The nurse station (node 4) responds to the alert by a servo-driven audible alarm, a blinking LED and a flashing LCD message. All outputs are cleared when a nurse presses the reset button. The combination of motion detection and presence sensing provides a reliable, low-cost and easily scalable approach to increase patient safety and reduce nurse response times in hospital wards.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/C_wZMfkWdTs" title="Project 16 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 17 - Distributed Sensing and Control for an Automated Warehouse Parcel Sorter
- **Students:** Diya Bhavsar, Khushi Prajapati, Dhrumi Harshkumar Mahar
- **Brief Summary:** In today’s e-commerce environment, parcel sorting has become a critical time-sensitive activity in a warehouse; however, without volumes to warrant an automated sorter, people still visually estimate the dimensions of each parcel and manually direct parcels to their destination, which is a tedious, repetitive, and error-prone process. This paper describes the concept of a distributed parcel sorter, wherein sensing, decision making, and actuating are distributed through networked nodes, namely a classification node that senses dimensions using overhead ultrasonic sensors and optical presence verification, a sort controller that monitors the parcels and commands them to be sorted, and a diverter node that directs the parcels to their destinations. Eight engineering problems that emerge due to such a design are examined, including temperature-sensitive ranging errors, optical verification, parcel tracking, deterministic communication, message authentication, actuation timing, functional safety, and cybersecurity. For the five most important ones, genuine alternatives are compared using certain criteria, and their selection results in temperature-compensated and filtered ultrasonic ranging, parcel tracking using encoders, Controller Area Network fieldbus, heartbeat and timeout message protocol, and relay emergency stop circuitry with safe torque off feature. An Arduino-based prototype of three nodes interconnected via an Inter-Integrated Circuit bus was developed to implement the chain of classification, verification, conveying, and diverting for parcels of two size categories. The project demonstrates how a relatively cheap and distributed solution can be designed through the application problem towards a reasonable solution, and what should be done with a benchtop prototype in order to use it in a warehouse environment.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/PdMa8PIS1FI" title="Project 17 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 18 - Two-Node Mobile Soil Monitoring Rover with Obstacle Detection and Audible Alerts
- **Students:** Chetan Sheshrao Dhole, Ramal Jayaweera
- **Brief Summary:** A mobile rover can demonstrate how industrial automation combines sensing, sequential control, actuation and communication between controllers. This study considers a two-Arduino rover that moves using a dual H-bridge motor driver, detects a nearby object with an ultrasonic sensor, and lowers a servo-mounted soil probe for an analogue reading. The operation and sampling sequence is carried out by one controller, and when a digital signal is received, the second controller makes an audible sound. The control thresholds that were set to identify obstacles is 15 cm and 450 analog-to-digital converter counts for soil sensors. Once the rover receives data from soil sensor, it moves into measurement and notifies the navigation system that process will be resumed. Engineering requirements involve programmed delay for stopping rover, false ultrasound signals, lack of soil threshold calibration, stop waiting below soil threshold and reliability of the connection between the two controllers. The engineering analysis highlights the importance of response time and reliable sensor readings in autonomous rover operation. Delays in stopping can increase the risk of collisions, while an uncalibrated soil-moisture threshold may lead to incorrect soil-condition decisions. These findings identify key improvements needed to make the rover more dependable for practical agricultural applications.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/B4CCzyoszh0" title="Project 18 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<br>

### Project 19 - Distributed Smart Greenhouse Irrigation and Crop Environment Monitoring System
- **Students:** Mathushanan Mahendrarajah, Zarif Aaiman Beg
- **Brief Summary:** Greenhouse cultivation requires monitoring environmental conditions to maintain suitable growing conditions and reduce unnecessary irrigation. This paper presents, a low-cost distributed greenhouse monitoring and control prototype implemented using two Arduino Uno boards. Node 1 measures soil moisture using a resistive moisture sensor and temperature using an LM35DZ sensor. The measurements are transmitted to Node 2 through an inter-integrated circuit (I²C) connection using a four-byte data frame every 500 ms. Node 2 reconstructs the sensor measurements, calculates relative soil moisture using calibrated raw endpoints of 26 and 650, and applies threshold-based control. Irrigation is commanded to open when moisture falls below 35% and to close when it reaches or exceeds 40%, with hysteresis retaining the previous state between these thresholds. Temperature warning LEDs indicate readings below 24 °C and above 26 °C, while a servo represents ventilation control. The prototype demonstrates distributed sensing, inter-controller communication and automated control using inexpensive hardware. However, the moisture percentage is a relative calibrated value rather than a direct measurement of volumetric water content, and the servo outputs simulate rather than verify actual irrigation and ventilation performance. The controller also lacks a stale-data timeout. Experimental accuracy and reliability must therefore be established through repeated measurements and fault testing before the prototype can be considered suitable for real greenhouse deployment.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/2wxuFuQgmOM" title="Project 19 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>
