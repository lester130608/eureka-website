// School calendar. Update once a year.
// `type` picks the label and color; `end` is set for date ranges.
export type CalendarType = 'school' | 'holiday' | 'recess' | 'planning';

export const calendar: {
  year: string;
  events: { date: string; end?: string; type: CalendarType; en: string; es: string }[];
} = {
  year: '2026-2027',
  events: [
    { date: '2026-08-17', type: 'school', en: 'First day of school. 1st grading period begins', es: 'Primer día de clases. Comienza el 1.er período' },
    { date: '2026-09-07', type: 'holiday', en: 'Labor Day', es: 'Día del Trabajo (Labor Day)' },
    { date: '2026-09-21', type: 'planning', en: 'Teacher planning day', es: 'Día de planificación de maestros' },
    { date: '2026-10-16', type: 'school', en: '1st grading period ends', es: 'Termina el 1.er período' },
    { date: '2026-10-19', type: 'school', en: '2nd grading period begins', es: 'Comienza el 2.º período' },
    { date: '2026-11-11', type: 'holiday', en: 'Veterans Day', es: 'Día de los Veteranos' },
    { date: '2026-11-23', end: '2026-11-25', type: 'recess', en: 'Recess days', es: 'Días de receso' },
    { date: '2026-11-26', type: 'holiday', en: 'Thanksgiving', es: 'Día de Acción de Gracias' },
    { date: '2026-11-27', type: 'recess', en: 'Day after Thanksgiving. Recess day', es: 'Día después de Acción de Gracias. Receso' },
    { date: '2026-12-18', type: 'planning', en: 'Teacher planning day', es: 'Día de planificación de maestros' },
    { date: '2026-12-21', end: '2027-01-01', type: 'recess', en: 'Winter recess', es: 'Receso de invierno' },
    { date: '2027-01-14', type: 'school', en: '2nd grading period ends', es: 'Termina el 2.º período' },
    { date: '2027-01-15', type: 'planning', en: 'Teacher planning day', es: 'Día de planificación de maestros' },
    { date: '2027-01-18', type: 'holiday', en: 'Dr. Martin Luther King Jr. Day', es: 'Día de Martin Luther King Jr.' },
    { date: '2027-01-19', type: 'school', en: '3rd grading period begins', es: 'Comienza el 3.er período' },
    { date: '2027-02-15', type: 'holiday', en: 'Presidents Day', es: 'Día de los Presidentes' },
    { date: '2027-03-19', type: 'school', en: '3rd grading period ends', es: 'Termina el 3.er período' },
    { date: '2027-03-22', end: '2027-03-26', type: 'recess', en: 'Spring recess', es: 'Receso de primavera' },
    { date: '2027-03-29', type: 'school', en: '4th grading period begins', es: 'Comienza el 4.º período' },
    { date: '2027-04-16', type: 'planning', en: 'Teacher planning day', es: 'Día de planificación de maestros' },
    { date: '2027-05-31', type: 'holiday', en: 'Memorial Day', es: 'Día de los Caídos (Memorial Day)' },
    { date: '2027-06-03', type: 'school', en: 'Last day of school. 4th grading period ends', es: 'Último día de clases. Termina el 4.º período' },
    { date: '2027-06-04', type: 'planning', en: 'Teacher planning day', es: 'Día de planificación de maestros' },
  ],
};
