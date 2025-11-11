import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const PatientLayout = () => {
  return (
    <div className="flex h-screen">
      <aside className="flex w-64 flex-col bg-white dark:bg-[#111c22] border-r border-gray-200 dark:border-gray-700/50">
        <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-200 dark:border-gray-700/50">
          <div className="text-primary size-8">
            <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H8v-2h3V7h2v4h3v2h-3v4h-2z"></path>
            </svg>
          </div>
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">HealthApp</h1>
        </div>
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex flex-col gap-2">
            <NavLink to="/patient/dashboard" className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 ${isActive ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800/50'}`}>
              <span className="material-symbols-outlined fill">dashboard</span>
              <p className="text-sm font-medium">Dashboard</p>
            </NavLink>
            <NavLink to="/patient/appointments" className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 ${isActive ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800/50'}`}>
              <span className="material-symbols-outlined">calendar_month</span>
              <p className="text-sm font-medium">Appointments</p>
            </NavLink>
            <NavLink to="/patient/messages" className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 ${isActive ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800/50'}`}>
              <span className="material-symbols-outlined">mail</span>
              <p className="text-sm font-medium">Messages</p>
            </NavLink>
            <NavLink to="/patient/results" className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 ${isActive ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800/50'}`}>
              <span className="material-symbols-outlined">science</span>
              <p className="text-sm font-medium">Test Results</p>
            </NavLink>
            <NavLink to="/patient/medications" className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 ${isActive ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800/50'}`}>
              <span className="material-symbols-outlined">pill</span>
              <p className="text-sm font-medium">Medications</p>
            </NavLink>
            <NavLink to="/patient/billing" className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 ${isActive ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800/50'}`}>
              <span className="material-symbols-outlined">receipt_long</span>
              <p className="text-sm font-medium">Billings</p>
            </NavLink>
          </div>
          <div className="flex flex-col gap-2 border-t border-gray-200 dark:border-gray-700/50 pt-4">
            <NavLink to="/patient/settings" className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 ${isActive ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800/50'}`}>
              <span className="material-symbols-outlined">settings</span>
              <p className="text-sm font-medium">Account Settings</p>
            </NavLink>
            <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800/50" href="#">
              <span className="material-symbols-outlined">logout</span>
              <p className="text-sm font-medium">Logout</p>
            </a>
          </div>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 flex items-center justify-between whitespace-nowrap border-b border-gray-200 dark:border-gray-700/50 bg-background-light/80 dark:bg-background-dark/80 px-10 py-4 backdrop-blur-sm">
          <div className="flex-1">
            <label className="relative flex w-full max-w-sm items-center">
              <span className="material-symbols-outlined absolute left-4 text-gray-500 dark:text-gray-400">search</span>
              <input className="form-input w-full rounded-lg border-gray-300 bg-gray-100 py-2 pl-12 pr-4 text-sm text-gray-800 placeholder:text-gray-500 focus:border-primary focus:ring-primary dark:border-gray-700 dark:bg-[#233c48] dark:text-white dark:placeholder:text-gray-400" placeholder="Search records, messages..." type="search" />
            </label>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-[#233c48] dark:text-gray-300 dark:hover:bg-gray-700">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>
            </button>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAOBHOyFMt7NP08kf199bW_92_8qA0EkWak9NVRK2VOG8sErBfxYFHQDrqlCTgCDah7PsHZgR6RkUqnF2sVfegje4Gdo0U-0YqWsz4fw40zd9WxFdATu521vK_W01pG32w336N7ajtQUN7VY5mH1xwuDJ-X-u8KuRQp51EvxSoislRoB02V_GDNGlo64aSFnx9dmnfEkkL5Zxf41qylHiCuGXpIdaMAMxE52Ns6c93oc6iWRtsuWMijaVbtL3IYwhC97n1aJ5rVPaA")' }}></div>
              <div className="flex flex-col text-sm">
                <h2 className="font-medium text-gray-800 dark:text-white">Maria Sanchez</h2>
                <p className="text-gray-500 dark:text-gray-400">Patient ID: 789123</p>
              </div>
            </div>
          </div>
        </header>
        <div className="p-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default PatientLayout;
