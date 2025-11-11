import React from 'react';

const ClinicianAppointments = () => {
  const calendarDays = [
    { day: '26', appointments: [] }, { day: '27', appointments: [] }, { day: '28', appointments: [] }, { day: '29', appointments: [] },
    { day: '1', appointments: [] }, { day: '2', appointments: [] }, { day: '3', appointments: [] },
    { day: '4', appointments: [{ time: '09:00', name: 'Olivia Chen' }, { time: '10:30', name: 'Liam Johnson' }] },
    { day: '5', appointments: [{ time: '09:00', name: 'Ava Garcia' }, { time: '11:15', name: 'Noah Williams' }, { time: '14:00', name: 'Emma Jones' }, { time: '15:00', name: 'Extra 1' }, { time: '16:00', name: 'Extra 2' }], active: true },
    { day: '6', appointments: [{ time: '10:00', name: 'Lucas Brown' }] }, { day: '7', appointments: [] },
    { day: '8', appointments: [{ time: '13:00', name: 'Sophia Miller' }, { time: '15:00', name: 'Mason Wilson' }] }, { day: '9', appointments: [] }, { day: '10', appointments: [] }
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Appointment Management</h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark mt-1">View, schedule, and manage patient appointments.</p>
      </div>
      <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl">
        <div className="flex items-center justify-between p-4 border-b border-border-light dark:border-border-dark">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold">March 2024</h2>
            <div className="flex items-center">
              <button className="p-2 rounded-full hover:bg-primary/10 transition-colors"><span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">chevron_left</span></button>
              <button className="p-2 rounded-full hover:bg-primary/10 transition-colors"><span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">chevron_right</span></button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-sm font-semibold rounded-md bg-primary/10 text-primary">Week</button>
            <button className="px-3 py-1.5 text-sm font-medium rounded-md hover:bg-primary/10 transition-colors text-text-secondary-light dark:text-text-secondary-dark">Month</button>
            <button className="px-3 py-1.5 text-sm font-medium rounded-md hover:bg-primary/10 transition-colors text-text-secondary-light dark:text-text-secondary-dark">Day</button>
          </div>
        </div>
        <div className="grid grid-cols-7">
          <div className="text-center py-3 text-sm font-semibold text-text-secondary-light dark:text-text-secondary-dark border-b border-r border-border-light dark:border-border-dark">Mon</div>
          <div className="text-center py-3 text-sm font-semibold text-text-secondary-light dark:text-text-secondary-dark border-b border-r border-border-light dark:border-border-dark">Tue</div>
          <div className="text-center py-3 text-sm font-semibold text-text-secondary-light dark:text-text-secondary-dark border-b border-r border-border-light dark:border-border-dark">Wed</div>
          <div className="text-center py-3 text-sm font-semibold text-text-secondary-light dark:text-text-secondary-dark border-b border-r border-border-light dark:border-border-dark">Thu</div>
          <div className="text-center py-3 text-sm font-semibold text-text-secondary-light dark:text-text-secondary-dark border-b border-r border-border-light dark:border-border-dark">Fri</div>
          <div className="text-center py-3 text-sm font-semibold text-text-secondary-light dark:text-text-secondary-dark border-b border-r border-border-light dark:border-border-dark">Sat</div>
          <div className="text-center py-3 text-sm font-semibold text-text-secondary-light dark:text-text-secondary-dark border-b border-border-light dark:border-border-dark">Sun</div>

          {calendarDays.map((item, index) => (
            <div key={index} className={`h-40 border-b border-r border-border-light dark:border-border-dark p-2 ${item.active ? 'bg-primary/5' : ''}`}>
              <span className={`font-semibold ${item.active ? 'text-primary' : ''}`}>{item.day}</span>
              <div className="mt-1 space-y-1">
                {item.appointments.slice(0, 3).map((appt, apptIndex) => (
                  <div key={apptIndex} className={`p-1 rounded text-xs truncate ${item.active && apptIndex === 0 ? 'bg-primary text-white' : 'bg-secondary/20 text-secondary'}`}>
                    {appt.time} {appt.name}
                  </div>
                ))}
                {item.appointments.length > 3 && (
                  <div className="text-center text-xs text-primary font-medium mt-1 cursor-pointer">+{item.appointments.length - 3} more</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClinicianAppointments;
