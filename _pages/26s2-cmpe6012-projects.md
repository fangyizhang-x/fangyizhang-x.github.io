---
layout: page
permalink: /teaching/cmpe6012-26s2/
title: 2026 Semester 2 CMPE6012 Student Projects
description: Student project showcase for the 2026 Semester 2 delivery of CMPE6012 - Artificial Intelligence and Machine Learning in Embedded Systems
nav: false
---

## CMPE6012 - Artificial Intelligence and Machine Learning in Embedded Systems

This page presents selected final projects from the **2026 Semester 2** delivery of [CMPE6012: Artificial Intelligence and Machine Learning in Embedded Systems](https://handbook.curtin.edu.au/units/unit-pg-artificial-intelligence-and-machine-learning-in-embedded-systems--cmpe6012v1), showcasing projects whose team members agreed to share their work publicly (not all projects from the cohort are listed).

These Embedded AI/ML projects demonstrate the successful translation of fundamental Machine Learning concepts into practical, real-time solutions. Throughout the unit, students were guided to leverage state-of-the-art pre-trained models to address real-world challenges on resource-constrained embedded platforms. By optimizing and deploying these models on NVIDIA Jetson hardware, students have provided tangible evidence of their proficiency in Edge AI, inference acceleration using TensorRT, and hardware-software co-design (skills highly valued in modern intelligent systems engineering).

*We acknowledge the dedication, technical innovation, and professional engagement demonstrated by the entire cohort.*

<br>

### Project 1 - Embedded AI-Based Hi-Vis PPE Access Control with Temporal Decision-Making
- **Students:** Rayed Farhad, Shadman Sabiq Rahman
- **Brief Summary:** Automated PPE detectors are often used to replace the need for manual checks of workers’ vests at the entrances to a site. However, the detectors typically assess each video frame independently of the others, meaning that a misdetection in any single frame can potentially allow a worker without the correct PPE to enter the site, or prevent a worker with the correct PPE from entering. To improve upon this, the project described developed an access control gate with a temporal decision layer between the detector and the access gate. A YOLO26s detector identifies the people and the hi-vis vests in the image, matches the vests to the people, then sends an appropriate command to an Arduino to open or close the gate. The command is only sent after the decision to send one of the commands to the Arduino has held for 3 seconds. The Arduino then opens the gate and verifies the position of the gate with a light-dependent resistor, then reports its position back to the Jetson. The model was optimised for use at the edge by fine-tuning the COCO-pretrained small YOLO26 variant on two merged Kaggle datasets reduced to two classes; pseudo-labelling unlabelled persons raised person mAP50 from 0.007 to 0.871. The model was deployed on an NVIDIA Jetson Orin Nano Super with a threaded camera reader, 640×480 capture and 320-pixel inference input, running on the CPU at an average of 7 FPS, so each 3 s decision draws on about 21 frames. The detector reached 0.884 mAP50, with 0.942 vest precision and 0.848 recall, on 1,249 test images, and every gate command in the demonstration was acknowledged and confirmed by the position sensor. The main contribution is a closed-loop temporal decision layer that makes an existing PPE detector suitable for physical access control.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/FGVXY6ySBco" title="Project 1 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

- **Code:** [GitHub Repository](https://github.com/RayedFarhad/Yolo26s_PPE_detect_using_Jetson_orin_nano)

<br>

### Project 2 - Design of an Ultrasonic-Gated Embedded AI Fall Detection System on NVIDIA Jetson Orin Nano
- **Students:** Zhiqing Yang, Yug Hemantkumar Patel
- **Brief Summary:** This project presents the design and implementation of a real-time, vision-based fall detection system using the NVIDIA Jetson Orin Nano platform. The system integrates six functional modules, including camera acquisition, human pose estimation, temporal fall classification, ultrasonic proximity sensing, decision fusion, and an Arduino-based LED alarm. A pretrained YOLOv8n-Pose model, optimised using TensorRT FP16, is employed to detect multiple individuals and extract 17 human body keypoints. The extracted pose information is processed by a Gated Recurrent Unit (GRU) neural network using sequences of 30 frames with 55 features per frame to classify human movements into three categories: `NO_FALL`, `FALL_TRANSITION`, and `POST_FALL`. To improve detection across different fall directions, a dual-path inference approach processes both original and horizontally mirrored pose sequences using shared GRU model weights. Independent temporal confirmation mechanisms are applied to prevent isolated predictions from directly triggering an alarm. Additionally, an ultrasonic sensor controls the activation of visual inference to reduce unnecessary computational processing. Once a fall is confirmed, the Jetson communicates with an Arduino UNO through USB serial communication to activate an LED alarm. The trained GRU v2 model achieved 96.04% classification accuracy on a held-out evaluation set of 101 labelled windows. System-level testing also demonstrated successful detection of controlled falls and hardware alarm activation. However, further evaluation under diverse environmental conditions and with larger datasets is required to establish real-world reliability. Overall, the project demonstrates the feasibility of integrating deep learning, embedded computing, and sensor-based control for real-time fall detection.
- **Demo Video:**
<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe src="https://www.youtube.com/embed/YMFChZrJzMU" title="Project 2 Demo" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>
