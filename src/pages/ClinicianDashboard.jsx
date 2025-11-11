import React from 'react';

const ClinicianDashboard = () => {
  const appointments = [
    { time: '09:00 AM', name: 'Olivia Chen', reason: 'Annual Check-up', status: 'Confirmed', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxVkxmvdd7Bm-7jKeMuiFOGOqvMvvXN31pPDp16sPLXvKlYOzxI3I4ghFTHRrztZ52wARat9PbCko3Yp1OM2M2yy04xoiH-X1z5ntP0WMGPNbomqzKwJau-Cu9nXOmoBu0u7M6V4OR6TX1lX43cNeQnx-IHIFJQ8bszim9Jyiyvy2RB1DZMCTzinO9-OYwjyfhVkTdm80m5qcOQKh8kA1PNLGvAD1RvJLV47I2hAstPiaQUFoxBKwlffMvQWU0TvD1M3A8fdL9SHI' },
    { time: '10:30 AM', name: 'Liam Johnson', reason: 'Follow-up: Blood Pressure', status: 'Checked-in', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDneQG28kx9helW7fC2vMb-EIabsnlZxkpTTNRY1CIhgs251_Ktoe7dGL5vsZPoOiwJjOdMLbFX5k-5nCuebPyCg5sWnPubOkugrsnyJjGjnck20KkuEfloGzpvIrP45FyQ2Z_yoXHXrQhVWuUcPvu7E9v--4JetFOTKyHoToxqTZ9ZrTttpTs3RduoPzZVkahYsDWFcQ9DQERJIIg0xOQR0SgioOqeDZy8J-yrrxn_SVHVB-ayQqfFUKFAsWJfgrlNHGwQ3unIqpY' },
    { time: '11:15 AM', name: 'Ava Garcia', reason: 'Telehealth Consultation', status: 'Confirmed', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJbv5-AOyagS6DGMejpoeLvn2616_Bl_5xGmcMfMV-V7SjvDX5d8cNK5s4CtXQ0OSfA3xkyxgDfh1h4OAXDziULSVcVZvGtKvde4h_WFsduOH951X50k7dpIw7bwiaQJ6P7rObaTJ9DBXTqwSCmV8K83fkuIR2HxcmOXAENmKibQ0bbxCCV9zST8u6K8S7jmNWLYuVsuqabxePjcLShAO4J3APp3RIUHPBmoxazzUx2GdDtuSq9oHbcfGxZVRv7LZSiB5mvsPwJRQ' },
  ];

  const messages = [
    { type: 'CRITICAL LAB RESULT', patient: 'John Smith', details: 'Potassium level is high. Please review immediately.', icon: 'error', color: 'danger' },
    { from: 'Noah Williams', details: 'Quick question about my new prescription...', icon: 'chat', color: 'text-secondary-light' },
    { from: 'Dr. Isabella Brown', details: 'Could you take a look at the ECG for...', icon: 'chat', color: 'text-secondary-light' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark mt-1">Welcome back, Dr. Reed. Here's a summary of your day.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="flex flex-col gap-2 rounded-xl p-6 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark">
          <p className="text-base font-medium text-text-secondary-light dark:text-text-secondary-dark">Today's Appointments</p>
          <p className="text-3xl font-bold">12</p>
        </div>
        <div className="flex flex-col gap-2 rounded-xl p-6 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark">
          <p className="text-base font-medium text-text-secondary-light dark:text-text-secondary-dark">Unread Messages</p>
          <p className="text-3xl font-bold">5</p>
        </div>
        <div className="flex flex-col gap-2 rounded-xl p-6 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark">
          <p className="text-base font-medium text-text-secondary-light dark:text-text-secondary-dark">Records to Review</p>
          <p className="text-3xl font-bold">3</p>
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Upcoming Appointments</h2>
            <a className="text-sm font-semibold text-primary hover:underline" href="#">View Full Schedule</a>
          </div>
          <div className="space-y-4">
            {appointments.map((appt, index) => (
              <div key={index} className="flex items-center gap-4 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                <p className="font-semibold text-sm w-20">{appt.time}</p>
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{ backgroundImage: `url("${appt.img}")` }}></div>
                <div className="flex-1">
                  <p className="font-semibold">{appt.name}</p>
                  <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">{appt.reason}</p>
                </div>
                <span className={`text-xs font-medium py-1 px-2 rounded-full ${appt.status === 'Checked-in' ? 'bg-green-500/20 text-green-500' : 'bg-secondary/20 text-secondary'}`}>{appt.status}</span>
                <button className="p-2 rounded-full hover:bg-primary/10"><span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">more_vert</span></button>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">Messages &amp; Alerts</h2>
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex gap-4 items-start p-3 rounded-lg ${msg.color === 'danger' ? 'bg-danger/10' : 'hover:bg-primary/5'}`}>
                <span className={`material-symbols-outlined text-${msg.color} mt-1`}>{msg.icon}</span>
                <div>
                  <p className={`font-semibold text-sm ${msg.color === 'danger' ? 'text-danger' : ''}`}>{msg.type || `From: ${msg.from}`}</p>
                  <p className="text-sm">{msg.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClinicianDashboard;
