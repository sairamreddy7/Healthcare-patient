import React from 'react';
import { Link } from 'react-router-dom';

const PatientDashboard = () => {
  // Mock Data
  const appointments = [
    {
      day: '28',
      month: 'OCT',
      title: 'Annual Physical Exam',
      time: '10:30 AM with Dr. Evelyn Reed',
    },
  ];

  const messages = [
    {
      sender: 'Dr. Alan Grant',
      preview: 'Regarding your recent lab results...',
      unread: true,
    },
  ];

  const results = [
    {
      name: 'Comprehensive Metabolic Panel',
      date: 'Oct 20, 2023',
      status: 'Available',
    },
  ];

  const medications = [
    { name: 'Lisinopril (10mg)', frequency: '1 daily' },
    { name: 'Metformin (500mg)', frequency: '2 daily' },
  ];

  const bills = {
    amount: '$75.00',
    dueDate: 'Nov 15, 2023',
  };


  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome back, Maria!</h1>
        <p className="text-gray-500 dark:text-gray-400">Here is a summary of your health records.</p>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {/* Upcoming Appointments */}
        <Link to="/patient/appointments" className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-lg dark:border-gray-700/50 dark:bg-[#111c22] dark:hover:shadow-primary/10">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <span className="material-symbols-outlined">calendar_month</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Upcoming Appointments</h3>
          </div>
          {appointments.map((appt, index) => (
            <div key={index} className="flex items-start gap-4 border-b border-gray-200 pb-4 dark:border-gray-700/50">
              <div className="flex flex-col items-center justify-center rounded bg-gray-100 px-3 py-1 text-center dark:bg-gray-800">
                <span className="text-xs font-bold uppercase text-primary">{appt.month}</span>
                <span className="text-xl font-bold text-gray-800 dark:text-gray-200">{appt.day}</span>
              </div>
              <div>
                <p className="font-semibold text-gray-800 dark:text-gray-100">{appt.title}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{appt.time}</p>
              </div>
            </div>
          ))}
          <p className="text-sm font-medium text-primary hover:underline mt-auto pt-2">View All Appointments</p>
        </Link>

        {/* Unread Messages */}
        <Link to="/patient/messages" className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-lg dark:border-gray-700/50 dark:bg-[#111c22] dark:hover:shadow-primary/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Unread Messages</h3>
            </div>
            {messages.filter(m => m.unread).length > 0 && <span className="rounded-full bg-red-500 px-2.5 py-0.5 text-sm font-semibold text-white">{messages.filter(m => m.unread).length}</span>}
          </div>
          {messages.map((msg, index) => (
            <div key={index} className="rounded-lg bg-gray-50 p-3 dark:bg-gray-800/50">
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{msg.sender}</p>
              <p className="truncate text-sm text-gray-500 dark:text-gray-400">{msg.preview}</p>
            </div>
          ))}
          <p className="text-sm font-medium text-primary hover:underline mt-auto pt-2">Go to Inbox</p>
        </Link>

        {/* Recent Test Results */}
        <Link to="/patient/results" className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-lg dark:border-gray-700/50 dark:bg-[#111c22] dark:hover:shadow-primary/10">
            <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <span className="material-symbols-outlined">science</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Test Results</h3>
            </div>
            {results.map((result, index) => (
                <div key={index} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                        <p className="font-semibold text-gray-800 dark:text-gray-100">{result.name}</p>
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800 dark:bg-green-900/50 dark:text-green-300">{result.status}</span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Results from {result.date} are ready for review.</p>
                </div>
            ))}
            <p className="text-sm font-medium text-primary hover:underline mt-auto pt-2">View Details</p>
        </Link>

        {/* Active Medications */}
        <Link to="/patient/medications" className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-lg dark:border-gray-700/50 dark:bg-[#111c22] dark:hover:shadow-primary/10">
            <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <span className="material-symbols-outlined">pill</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Active Medications</h3>
            </div>
            <ul className="space-y-2">
                {medications.map((med, index) => (
                    <li key={index} className="flex items-center justify-between">
                        <span className="text-gray-700 dark:text-gray-300">{med.name}</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{med.frequency}</span>
                    </li>
                ))}
            </ul>
            <p className="text-sm font-medium text-primary hover:underline mt-auto pt-2">View Full List</p>
        </Link>

        {/* Outstanding Bills */}
        <Link to="/patient/billing" className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-lg dark:border-gray-700/50 dark:bg-[#111c22] dark:hover:shadow-primary/10">
            <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <span className="material-symbols-outlined">receipt_long</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Outstanding Bills</h3>
            </div>
            <div className="flex flex-col items-start gap-1 rounded-lg bg-yellow-50 p-4 dark:bg-yellow-900/20">
                <p className="text-sm font-medium text-yellow-800 dark:text-yellow-300">You have an outstanding balance:</p>
                <p className="text-2xl font-bold text-yellow-900 dark:text-yellow-200">{bills.amount}</p>
                <p className="text-xs text-yellow-700 dark:text-yellow-400">Due by {bills.dueDate}</p>
            </div>
            <p className="text-sm font-medium text-primary hover:underline mt-auto pt-2">View Billing Details</p>
        </Link>
      </div>
    </div>
  );
};

export default PatientDashboard;
