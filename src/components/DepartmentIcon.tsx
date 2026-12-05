import React from 'react';
import {
  Stethoscope,
  Siren,
  Scissors,
  Baby,
  HeartPulse,
  ScanLine,
  Microscope,
  Pill,
  BriefcaseMedical,
  Users,
} from 'lucide-react';
import type { Department } from '../data/departments';

interface DepartmentIconProps {
  iconKey: Department['iconKey'];
  className?: string;
}

export const DepartmentIcon: React.FC<DepartmentIconProps> = ({
  iconKey,
  className = 'w-5 h-5',
}) => {
  switch (iconKey) {
    case 'stethoscope':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'siren':
      return <Siren className={className} aria-hidden="true" />;
    case 'scalpel':
      return <Scissors className={className} aria-hidden="true" />;
    case 'baby':
      return <Baby className={className} aria-hidden="true" />;
    case 'heartPulse':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'scan':
      return <ScanLine className={className} aria-hidden="true" />;
    case 'microscope':
      return <Microscope className={className} aria-hidden="true" />;
    case 'pill':
      return <Pill className={className} aria-hidden="true" />;
    case 'briefcase':
      return <BriefcaseMedical className={className} aria-hidden="true" />;
    case 'users':
    default:
      return <Users className={className} aria-hidden="true" />;
  }
};
