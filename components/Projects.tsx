import React from 'react';
import ProjectCard from './ProjectCard';
import { useLanguage } from '../context/LanguageContext';

export interface ProjectData {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  codeSnippet: string;
  fullInfo: string;
  gradient: string;
}

const Projects: React.FC = () => {
  const { t } = useLanguage();

  const PROJECTS: ProjectData[] = [
    {
      id: 1,
      title: "Laptop Motherboard Power Rail Repair",
      description: t('proj1_desc'),
      technologies: ["Microsoldering", "Diagnostics", "Power Rails"],
      gradient: "from-blue-600 to-indigo-800",
      codeSnippet: `V_in: 19V
V_out: 0V (Short)
Found: PQ301 Shorted
Action: Replaced MOSFET & Cap`,
      fullInfo: t('proj1_info')
    },
    {
      id: 2,
      title: "LED Portable Lamp From Recycled Cells",
      description: t('proj2_desc'),
      technologies: ["Li-ion", "TP4056", "PWM Dimming"],
      gradient: "from-purple-600 to-blue-800",
      codeSnippet: `Battery: 18650 3.7V
Charge: TP4056 1A
LED: 5W COB Array
Control: Potentiometer PWM`,
      fullInfo: t('proj2_info')
    },
    {
      id: 3,
      title: "Audio Amplifier Board Reconstruction",
      description: t('proj3_desc'),
      technologies: ["Audio Stages", "Trace Repair", "THT"],
      gradient: "from-indigo-600 to-purple-800",
      codeSnippet: `Stage: Class AB Output
Issue: Burned Traces
Fix: Jumper Wires 24AWG
Result: 0.05% THD restored`,
      fullInfo: t('proj3_info')
    },
    {
      id: 4,
      title: "Solar LED Module Repurposing",
      description: t('proj4_desc'),
      technologies: ["Solar", "Battery Management", "IoT"],
      gradient: "from-slate-700 to-purple-900",
      codeSnippet: `Input: 5V Solar / USB
Storage: 1200mAh Li-Po
Mode: Auto-Night / Manual
Efficiency: 92% Boost Conv`,
      fullInfo: t('proj4_info')
    },
    {
      id: 5,
      title: "Touch Button Controller Reuse",
      description: t('proj5_desc'),
      technologies: ["Reverse Engineering", "I2C/GPIO", "Capacitive"],
      gradient: "from-blue-900 to-indigo-900",
      codeSnippet: `IC: TTP223 / Custom MCU
Protocol: Logic High/Low
Pinout: VCC, GND, OUT1-5
Integration: ESP32 GPIO`,
      fullInfo: t('proj5_info')
    },
    {
      id: 6,
      title: "Custom Functional Prototype Board",
      description: t('proj6_desc'),
      technologies: ["Prototyping", "Regulation", "Testing"],
      gradient: "from-green-900 to-purple-900",
      codeSnippet: `Reg: LM2596 Adj Step-Down
Inputs: Tactile + Toggle
Outputs: LED + Terminal Block
Bus: Common GND Rail`,
      fullInfo: t('proj6_info')
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-bold mb-4">{t('projects_title')}</h2>
        <p className="text-slate-400">{t('projects_subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;