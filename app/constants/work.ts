import * as THREE from "three";
import { WorkTimelinePoint } from "../types";

export const WORK_TIMELINE: WorkTimelinePoint[] = [
  {
    point: new THREE.Vector3(0, 0, 0),
    year: "2018",
    title: "BCA",
    subtitle: "Annai Violet College of Arts and Science, Chennai",
    position: "right",
  },
  {
    point: new THREE.Vector3(-4, -4, -3),
    year: "2021",
    title: "Graduated",
    subtitle: "Bachelor of Computer Applications",
    position: "left",
  },
  {
    point: new THREE.Vector3(-3, -1, -6),
    year: "2022",
    title: "ISC Global Solutions",
    subtitle: "Junior Software Developer",
    position: "left",
  },
  {
    point: new THREE.Vector3(0, -1, -10),
    year: "2025",
    title: "Eleware Technology Sdn Bhd",
    subtitle: ".NET Full Stack Developer",
    position: "left",
  },
  {
    point: new THREE.Vector3(1, 1, -12),
    year: "Present",
    title: "Malaysia",
    subtitle: "On-site",
    position: "right",
  },
];
