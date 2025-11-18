
import React from 'react';

interface IconProps {
  children?: React.ReactNode;
  className?: string;
}

function Icon({ children, className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className || "h-6 w-6"}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      {children}
    </svg>
  );
}

interface SvgProps {
  className?: string;
}

export function PlusIcon({ className }: SvgProps) {
  return (
    <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></Icon>
  );
}

export function SunIcon({ className }: SvgProps) {
  return (
    <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></Icon>
  );
}

export function MoonIcon({ className }: SvgProps) {
  return (
    <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></Icon>
  );
}

export function GridIcon({ className }: SvgProps) {
  return (
    <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></Icon>
  );
}

export function ListIcon({ className }: SvgProps) {
  return (
    <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" /></Icon>
  );
}

export function KanbanIcon({ className }: SvgProps) {
  return (
    <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" /></Icon>
  );
}

export function CloseIcon({ className }: SvgProps) {
  return (
    <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></Icon>
  );
}

export function TrashIcon({ className }: SvgProps) {
  return (
    <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></Icon>
  );
}

export function EditIcon({ className }: SvgProps) {
  return (
    <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></Icon>
  );
}

export function CalendarIcon({ className }: SvgProps) {
  return (
    <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></Icon>
  );
}

export function SearchIcon({ className }: SvgProps) {
  return (
    <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></Icon>
  );
}

export function ChevronDownIcon({ className }: SvgProps) {
  return (
    <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></Icon>
  );
}

export function ClockIcon({ className }: SvgProps) {
  return (
    <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></Icon>
  );
}

export function FlagIcon({ className }: SvgProps) {
  return (
    <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0l5-2 4 2 5-2m-9 2l4-2 5 2m0 0v4m-5-2v4m4-4v4" /></Icon>
  );
}

export function ChartIcon({ className }: SvgProps) {
  return (
    <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></Icon>
  );
}

export function PomodoroIcon({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className || "h-4 w-4"}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
      <path d="M11 7h2v6h-2z" />
      <path d="M12.5 17.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
      <path d="M15.94 6.06c-.39-.39-1.02-.39-1.41 0L12 8.59l-2.53-2.53c-.39-.39-1.02-.39-1.41 0s-.39 1.02 0 1.41L10.59 10l-2.53 2.53c-.39.39-.39 1.02 0 1.41s1.02.39 1.41 0L12 11.41l2.53 2.53c.39.39 1.02.39 1.41 0s.39-1.02 0-1.41L13.41 10l2.53-2.53c.39-.39.39-1.03 0-1.41z" transform="rotate(45 12 12)"/>
    </svg>
  );
}
