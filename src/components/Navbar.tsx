import { UserSession } from '../types';
import { SIMULATED_USERS } from '../data';
import { BookOpen, UserCheck, Shield, HelpCircle, Activity } from 'lucide-react';

interface NavbarProps {
  currentUser: UserSession;
  onUserChange: (user: UserSession) => void;
  showAdminLogs: boolean;
  onToggleAdminLogs: (show: boolean) => void;
  onGoHome: () => void;
}

export default function Navbar({
  currentUser,
  onUserChange,
  showAdminLogs,
  onToggleAdminLogs,
  onGoHome,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200/80 shadow-sm shadow-slate-100/40 dark:bg-zinc-900 dark:border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand */}
          <div
            onClick={onGoHome}
            className="flex items-center gap-3 cursor-pointer group hover:opacity-95 transition-all animate-fade-in"
            id="nav-logo"
          >
            <div className="w-9 h-9 bg-indigo-600 text-white rounded-xl flex items-center justify-center group-hover:bg-indigo-700 transition-all shadow-md shadow-indigo-600/10 hover:scale-105">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-900 tracking-tight text-base sm:text-lg dark:text-zinc-100 font-display">
                  TermWiki
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.5 bg-slate-100 text-slate-500 text-[9px] font-bold rounded uppercase tracking-wider dark:bg-zinc-800 dark:text-zinc-400">
                  Enterprise
                </span>
              </div>
              <span className="text-[10px] text-slate-400 font-medium tracking-wide block dark:text-zinc-500">
                사내 용어 및 약어 집단지성 위키
              </span>
            </div>
          </div>

          {/* Controls & Simulators */}
          <div className="flex items-center gap-3">
            {/* Admin Logs Toggle for Admins */}
            {currentUser.role === 'admin' && (
              <button
                onClick={() => onToggleAdminLogs(!showAdminLogs)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  showAdminLogs
                    ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-400 dark:border-indigo-900'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800'
                }`}
                title="관리자 제어 패널"
                id="btn-admin-logs"
              >
                <Activity className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">관리자 패널</span>
              </button>
            )}

            {/* Simulated User Selector */}
            <div className="relative flex items-center gap-2 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-1.5 dark:bg-zinc-900 dark:border-zinc-800">
              <div className="flex items-center gap-1.5">
                {currentUser.role === 'admin' ? (
                  <Shield className="w-3.5 h-3.5 text-indigo-600" />
                ) : (
                  <UserCheck className="w-3.5 h-3.5 text-indigo-600" />
                )}
                <div className="text-left leading-none">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-slate-800 dark:text-zinc-200">
                      {currentUser.name}
                    </span>
                    <span className={`text-[9px] px-1.5 py-0.2 rounded font-bold uppercase ${
                      currentUser.role === 'admin' 
                        ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400' 
                        : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400'
                    }`}>
                      {currentUser.role === 'admin' ? '관리자' : '일반'}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 block max-w-[120px] truncate sm:max-w-none dark:text-zinc-500 mt-1">
                    {currentUser.department}
                  </span>
                </div>
              </div>

              {/* Selector dropdown/list for demo */}
              <div className="h-4 w-px bg-slate-200 dark:bg-zinc-800 mx-1"></div>
              <select
                value={currentUser.name}
                onChange={(e) => {
                  const selected = SIMULATED_USERS.find((u) => u.name === e.target.value);
                  if (selected) onUserChange(selected);
                }}
                className="text-xs bg-transparent border-none text-slate-500 hover:text-slate-800 focus:outline-none cursor-pointer font-semibold dark:text-zinc-400 dark:hover:text-white"
                title="시뮬레이션 임직원 전환"
                id="user-role-select"
              >
                {SIMULATED_USERS.map((user) => (
                  <option key={user.name} value={user.name} className="dark:bg-zinc-900 dark:text-zinc-100">
                    {user.name} ({user.role === 'admin' ? '관리자' : '일반'})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
