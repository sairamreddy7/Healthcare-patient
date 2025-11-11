import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const AdminLayout = () => {
  return (
    <div className="flex h-screen">
      <aside className="flex w-64 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark">
        <div className="flex items-center gap-3 p-6 text-primary">
          <div className="size-8">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z" fill="currentColor"></path>
            </svg>
          </div>
          <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] text-slate-900 dark:text-white">HealthApp</h2>
        </div>
        <div className="flex flex-1 flex-col justify-between p-4">
          <div className="flex flex-col gap-2">
            <NavLink to="/admin/dashboard" className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 ${isActive ? 'bg-primary/20 text-primary active' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'}`}>
              <span className="material-symbols-outlined text-2xl">dashboard</span>
              <p className="text-sm font-medium leading-normal">Dashboard</p>
            </NavLink>
            <NavLink to="/admin/users" className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 ${isActive ? 'bg-primary/20 text-primary active' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'}`}>
              <span className="material-symbols-outlined text-2xl">group</span>
              <p className="text-sm font-medium leading-normal">User Management</p>
            </NavLink>
            <NavLink to="/admin/settings" className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 ${isActive ? 'bg-primary/20 text-primary active' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'}`}>
              <span className="material-symbols-outlined text-2xl">settings</span>
              <p className="text-sm font-medium leading-normal">System Settings</p>
            </NavLink>
            <NavLink to="/admin/logs" className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 ${isActive ? 'bg-primary/20 text-primary active' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'}`}>
              <span className="material-symbols-outlined text-2xl">history</span>
              <p className="text-sm font-medium leading-normal">Audit Logs</p>
            </NavLink>
            <NavLink to="/admin/reports" className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 ${isActive ? 'bg-primary/20 text-primary active' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'}`}>
              <span className="material-symbols-outlined text-2xl">summarize</span>
              <p className="text-sm font-medium leading-normal">Reports</p>
            </NavLink>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1 border-t border-slate-200 dark:border-slate-800 pt-4">
              <NavLink to="/admin/account" className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 ${isActive ? 'bg-primary/20 text-primary active' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'}`}>
                <span className="material-symbols-outlined text-2xl">account_circle</span>
                <p className="text-sm font-medium leading-normal">Account Settings</p>
              </NavLink>
            </div>
            <div className="flex gap-3">
              <div className="aspect-square size-10 rounded-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBsZLEnOKTO3R7Rd_bU-5cH-u11qg3eTjVZY71g3YWRYHrGZYyuUrZ1gW8cXnIvyjSR6k9cJbekSClkmXbWhHeIjZScdq6hQmFxxf1_sHXhhC-WUyS4QTBnBLvp4z4UdmZ_dKKPFzpVzTst6kSvhR75x9l4x46xiflbFpX2Xdtu9MmLQr0HXoEd4zKtkIDerjjCDGq7ln8x_DiJk_FX-CP2vpH5u1B7HbFe7jYdaC1DzN1eAW4evyEt2Wv66Q3ITzLHNfSLhpGaDzc")' }}></div>
              <div className="flex flex-col">
                <h1 className="text-base font-medium leading-normal text-slate-900 dark:text-white">Dr. Evelyn Reed</h1>
                <p className="text-sm font-normal leading-normal text-slate-500 dark:text-slate-400">Administrator</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 flex items-center justify-between whitespace-nowrap border-b border-slate-200 bg-white/80 px-10 py-3 backdrop-blur-sm dark:border-slate-800 dark:bg-background-dark/80">
          <div className="flex items-center gap-4 text-slate-900 dark:text-white">
            <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">Admin Dashboard</h2>
          </div>
          <div className="flex flex-1 items-center justify-end gap-4">
            <label className="relative flex min-w-40 max-w-64 flex-col !h-10">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500 dark:text-slate-400">
                <span className="material-symbols-outlined text-2xl">search</span>
              </div>
              <input className="form-input h-full w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-slate-300 bg-white pl-10 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500" placeholder="Search" />
            </label>
            <button className="flex h-10 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-transparent p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
              <span className="material-symbols-outlined text-2xl">notifications</span>
            </button>
            <div className="aspect-square size-10 rounded-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBtHxSgzHlCbvxVhZvcaMVANqhqcAHzCYAwJYRaBc1_rTB0vKMppgo_lpf4iojLvrjD2J34fB5j23rLSxjr_wpx7VW05zGtF5mWciXjgPuMBBeX2WBZw4iMA_eNiGaIVelCRCgUyWVNf1nLqflB-6xdnY7ZJ1mUJHYrw2s6jyusx9ShZbfQIJd7bXyG-y5doY-vGpbLzXFwBPI8MEjMGmH0S5I1-JD5hH5K8ZqXUvyUvkOTCIa1WSJdGTL5BUOYibeUQRFYO0YnbQE")' }}></div>
          </div>
        </header>
        <div className="p-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
