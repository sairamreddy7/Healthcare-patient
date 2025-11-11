import React from 'react';

const AdminAccountSettings = () => {
  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-200 p-6 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Profile Information</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Update your personal details here.</p>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center gap-6">
            <div className="aspect-square size-24 rounded-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBsZLEnOKTO3R7Rd_bU-5cH-u11qg3eTjVZY71g3YWRYHrGZYyuUrZ1gW8cXnIvyjSR6k9cJbekSClkmXbWhHeIjZScdq6hQmFxxf1_sHXhhC-WUyS4QTBnBLvp4z4UdmZ_dKKPFzpVzTst6kSvhR75x9l4x46xiflbFpX2Xdtu9MmLQr0HXoEd4zKtkIDerjjCDGq7ln8x_DiJk_FX-CP2vpH5u1B7HbFe7jYdaC1DzN1eAW4evyEt2Wv66Q3ITzLHNfSLhpGaDzc")' }}></div>
            <div className="flex flex-col gap-2">
              <button className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90">Change Photo</button>
              <button className="rounded-lg border border-slate-300 bg-transparent px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">Remove Photo</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="fullName">Full Name</label>
              <input className="mt-1 block w-full rounded-lg border-slate-300 bg-white text-slate-900 focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white" id="fullName" type="text" defaultValue="Dr. Evelyn Reed" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="email">Email Address</label>
              <input className="mt-1 block w-full rounded-lg border-slate-300 bg-white text-slate-900 focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white" id="email" type="email" defaultValue="e.reed@healthapp.io" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="role">Role</label>
              <input className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-100 text-slate-500 focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 cursor-not-allowed" disabled id="role" type="text" defaultValue="Administrator" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="phone">Phone Number</label>
              <input className="mt-1 block w-full rounded-lg border-slate-300 bg-white text-slate-900 focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white" id="phone" type="tel" defaultValue="+1 (555) 123-4567" />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t border-slate-200 p-6 dark:border-slate-800">
          <button className="rounded-lg border border-slate-300 bg-transparent px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">Cancel</button>
          <button className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90">Save Changes</button>
        </div>
      </div>
    </div>
  );
};

export default AdminAccountSettings;
