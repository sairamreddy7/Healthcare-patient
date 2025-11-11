import React from 'react';

const AdminSettings = () => {
  return (
    <div>
      <div className="flex flex-wrap justify-between gap-3 pb-6">
        <div className="flex min-w-72 flex-col gap-2">
          <p className="text-3xl font-black leading-tight tracking-[-0.033em] text-slate-900 dark:text-white">System Configuration</p>
          <p className="text-base font-normal leading-normal text-slate-500 dark:text-slate-400">Manage global application settings and parameters.</p>
        </div>
        <div className="flex items-start gap-3">
          <button className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800">Discard Changes</button>
          <button className="rounded-lg border border-primary bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90 dark:border-primary dark:bg-primary dark:hover:bg-primary/90">Save Changes</button>
        </div>
      </div>
      <div className="space-y-8">
        {/* Security Policies */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/20">
              <span className="material-symbols-outlined text-3xl">security</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Security Policies</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Configure authentication, password policies, and session management.</p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 dark:border-slate-800 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="password-length">Minimum Password Length</label>
              <input className="form-input rounded-lg border-slate-300 bg-white text-slate-900 focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white w-full mt-1" id="password-length" type="number" defaultValue="12" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="session-timeout">Session Timeout (minutes)</label>
              <input className="form-input rounded-lg border-slate-300 bg-white text-slate-900 focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white w-full mt-1" id="session-timeout" type="number" defaultValue="30" />
            </div>
            <div className="flex items-center justify-between md:col-span-2">
              <div>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Enable Two-Factor Authentication (2FA)</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Require all users to set up 2FA for enhanced security.</p>
              </div>
              <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" defaultChecked className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-2 appearance-none cursor-pointer" id="toggle-2fa" />
                <label htmlFor="toggle-2fa" className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 cursor-pointer"></label>
              </div>
            </div>
          </div>
        </div>
        {/* Data Retention */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-4">
                <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/20">
                    <span className="material-symbols-outlined text-3xl">database</span>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Data Retention Settings</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Define policies for automatic data archival and deletion.</p>
                </div>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 dark:border-slate-800 md:grid-cols-2">
                <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="patient-records">Patient Records Retention (years)</label>
                    <input className="form-input rounded-lg border-slate-300 bg-white text-slate-900 focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white w-full mt-1" id="patient-records" type="number" defaultValue="7"/>
                </div>
                <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="audit-logs">Audit Log Retention (days)</label>
                    <input className="form-input rounded-lg border-slate-300 bg-white text-slate-900 focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white w-full mt-1" id="audit-logs" type="number" defaultValue="365"/>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
