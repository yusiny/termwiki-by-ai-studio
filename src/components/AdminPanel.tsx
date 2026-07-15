import React, { useState } from 'react';
import { Category, AdminLog, UserSession } from '../types';
import { 
  Shield, 
  Plus, 
  Trash2, 
  Clock, 
  Activity, 
  Info,
  Check,
  X,
  AlertTriangle,
  Cpu,
  GitBranch,
  Server,
  Users,
  Briefcase,
  Heart,
  BookOpen
} from 'lucide-react';

// Dynamic Icon mapping helper
export const CategoryIcon = ({ name, className = "w-4 h-4" }: { name: string, className?: string }) => {
  switch (name) {
    case 'Cpu': return <Cpu className={className} />;
    case 'GitBranch': return <GitBranch className={className} />;
    case 'Server': return <Server className={className} />;
    case 'Users': return <Users className={className} />;
    case 'Briefcase': return <Briefcase className={className} />;
    case 'Heart': return <Heart className={className} />;
    default: return <BookOpen className={className} />;
  }
};

interface AdminPanelProps {
  categories: Category[];
  adminLogs: AdminLog[];
  currentUser: UserSession;
  onAddCategory: (category: Omit<Category, 'id'>) => void;
  onDeleteCategory: (id: string) => void;
  onClose: () => void;
}

export default function AdminPanel({
  categories,
  adminLogs,
  currentUser,
  onAddCategory,
  onDeleteCategory,
  onClose,
}: AdminPanelProps) {
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [newCatIcon, setNewCatIcon] = useState('Briefcase');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleAddCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!newCatName.trim()) {
      setErrorMessage('카테고리 이름을 입력해 주세요.');
      return;
    }
    if (!newCatDesc.trim()) {
      setErrorMessage('카테고리 설명을 입력해 주세요.');
      return;
    }

    // Check duplicate
    if (categories.some(c => c.name.toLowerCase().includes(newCatName.trim().toLowerCase()))) {
      setErrorMessage('이미 유사한 카테고리가 존재합니다.');
      return;
    }

    onAddCategory({
      name: newCatName.trim(),
      description: newCatDesc.trim(),
      iconName: newCatIcon,
    });

    setNewCatName('');
    setNewCatDesc('');
    setSuccessMessage('새로운 카테고리가 등록되었습니다.');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleDeleteCategoryClick = (id: string, name: string) => {
    if (categories.length <= 1) {
      setErrorMessage('최소 하나의 카테고리는 유지되어야 합니다.');
      return;
    }
    if (window.confirm(`[${name}] 카테고리를 삭제하시겠습니까?\n해당 카테고리로 매핑된 기존 용어들은 시스템 카테고리로 이전되거나 필터링 시 노출되지 않을 수 있습니다.`)) {
      onDeleteCategory(id);
      setSuccessMessage('카테고리가 삭제되었습니다.');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const iconsToChoose = ['Cpu', 'GitBranch', 'Server', 'Users', 'Briefcase', 'Heart', 'BookOpen'];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-100/10 overflow-hidden dark:bg-zinc-900 dark:border-zinc-800/80 animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-rose-500/5 via-rose-500/[0.02] to-transparent px-6 py-6 border-b border-slate-150/80 dark:border-zinc-850 flex items-center justify-between">
        <div className="flex items-start sm:items-center gap-3">
          <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl dark:bg-rose-950/40 dark:text-rose-400 border border-rose-100/30">
            <Shield className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <h3 className="text-lg font-black text-slate-950 dark:text-zinc-150 flex flex-wrap items-center gap-2 font-display">
              시스템 관리자 제어 패널
              <span className="text-[10px] font-bold text-rose-600 bg-rose-50 border border-rose-100/30 px-2.5 py-0.5 rounded-lg dark:bg-rose-950/50 dark:text-rose-400">
                Authorized: {currentUser.name}
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-450">
              사내 인트라넷 위키의 카테고리 태그 체계 구성과 임직원 행위 로그를 관리합니다.
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-slate-50 text-slate-400 hover:text-slate-900 rounded-xl border border-transparent hover:border-slate-200/60 dark:hover:bg-zinc-800 dark:hover:text-white transition-all cursor-pointer"
          title="패널 닫기"
          id="btn-close-admin-panel"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Category Management */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-zinc-100 mb-3 flex items-center gap-1.5 font-display">
              <span className="w-1.5 h-3.5 bg-rose-500 rounded-full inline-block"></span>
              카테고리 관리 (F-2)
            </h4>

            {errorMessage && (
              <div className="mb-4 p-3.5 bg-red-50/50 border border-red-100/40 rounded-2xl text-xs text-red-700 flex items-start gap-2.5 dark:bg-red-950/20 dark:border-red-900/40 dark:text-red-400 animate-pulse">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
                <span className="font-semibold">{errorMessage}</span>
              </div>
            )}

            {successMessage && (
              <div className="mb-4 p-3.5 bg-emerald-50/50 border border-emerald-100/40 rounded-2xl text-xs text-emerald-700 flex items-start gap-2.5 dark:bg-emerald-950/20 dark:border-emerald-900/40 dark:text-emerald-400">
                <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
                <span className="font-semibold">{successMessage}</span>
              </div>
            )}

            {/* List of categories */}
            <div className="space-y-2 mb-6">
              {categories.map((cat) => (
                <div 
                  key={cat.id} 
                  className="flex items-center justify-between p-3.5 bg-slate-50/30 border border-slate-100 rounded-2xl dark:bg-zinc-950/20 dark:border-zinc-800/60"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white text-slate-500 rounded-xl border border-slate-200/60 shadow-sm dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-750">
                      <CategoryIcon name={cat.iconName} className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-zinc-200 block font-display">{cat.name}</span>
                      <span className="text-[10px] text-slate-400 dark:text-zinc-500 block max-w-[200px] truncate">{cat.description}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteCategoryClick(cat.id, cat.name)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl border border-transparent hover:border-red-100 transition-all dark:hover:bg-red-950/40 dark:hover:text-red-400 cursor-pointer"
                    title="카테고리 삭제"
                    id={`btn-delete-cat-${cat.id}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Form to add category */}
            <form onSubmit={handleAddCategorySubmit} className="p-5 border border-dashed border-slate-200 rounded-2xl bg-slate-50/20 dark:border-zinc-800 dark:bg-zinc-950/20">
              <span className="text-xs font-black text-slate-800 dark:text-zinc-200 block mb-3 font-display">신규 카테고리 추가</span>
              <div className="space-y-3.5">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-zinc-450 uppercase tracking-wider">카테고리명</label>
                  <input
                    type="text"
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    placeholder="예: 영업 및 마케팅 (Sales)"
                    className="w-full text-xs px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white dark:bg-zinc-900 dark:border-zinc-800 dark:text-white font-semibold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-zinc-450 uppercase tracking-wider">카테고리 설명</label>
                  <textarea
                    value={newCatDesc}
                    onChange={(e) => setNewCatDesc(e.target.value)}
                    placeholder="사내 비즈니스, 영업망, 해외 주재원 업무에 관련된 용어 분류"
                    rows={2}
                    className="w-full text-xs px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white dark:bg-zinc-900 dark:border-zinc-800 dark:text-white resize-none font-semibold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-zinc-450 uppercase tracking-wider">아이콘 선택</label>
                  <div className="flex flex-wrap gap-2">
                    {iconsToChoose.map((ic) => (
                      <button
                        key={ic}
                        type="button"
                        onClick={() => setNewCatIcon(ic)}
                        className={`p-2 rounded-xl border transition-all cursor-pointer ${
                          newCatIcon === ic
                            ? 'bg-rose-50 border-rose-300 text-rose-600 dark:bg-rose-950/40 dark:border-rose-900'
                            : 'bg-white border-slate-200 text-slate-400 hover:text-slate-600 dark:bg-zinc-850 dark:border-zinc-750'
                        }`}
                        title={ic}
                      >
                        <CategoryIcon name={ic} className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold py-3 px-3 rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-rose-600/10 transition-all cursor-pointer"
                  id="btn-submit-cat"
                >
                  <Plus className="w-3.5 h-3.5" />
                  카테고리 생성
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Side: Admin / Security Logs */}
        <div className="lg:col-span-7 flex flex-col h-full justify-between gap-6">
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-zinc-100 mb-3 flex items-center gap-1.5 font-display">
              <span className="w-1.5 h-3.5 bg-rose-500 rounded-full inline-block"></span>
              임직원 활동 및 시스템 로그 조회
            </h4>
            
            <div className="border border-slate-100 rounded-2xl overflow-hidden dark:border-zinc-800 bg-white dark:bg-zinc-950/40">
              <div className="bg-slate-50/50 px-4 py-2.5 text-[10px] font-black text-slate-400 tracking-wider uppercase grid grid-cols-12 gap-2 dark:bg-zinc-900/60 border-b border-slate-150/80 dark:border-zinc-800">
                <span className="col-span-3">일시</span>
                <span className="col-span-3">수정자</span>
                <span className="col-span-2">구분</span>
                <span className="col-span-4">상세 활동 내역</span>
              </div>

              <div className="divide-y divide-slate-100 max-h-[360px] overflow-y-auto dark:divide-zinc-800">
                {adminLogs.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-400 dark:text-zinc-500 font-sans">
                    아직 기록된 관리자 로그가 없습니다.
                  </div>
                ) : (
                  adminLogs.map((log) => (
                    <div 
                      key={log.id} 
                      className="px-4 py-3 text-xs grid grid-cols-12 gap-2 hover:bg-slate-50/40 dark:hover:bg-zinc-900/20 transition-colors font-sans"
                    >
                      {/* Timestamp */}
                      <span className="col-span-3 text-slate-400 font-mono flex items-center gap-1 shrink-0 dark:text-zinc-500">
                        <Clock className="w-3 h-3 text-slate-300" />
                        {new Date(log.timestamp).toLocaleDateString()} {new Date(log.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </span>
                      {/* Actor */}
                      <span className="col-span-3 font-semibold text-slate-700 truncate pr-1 dark:text-zinc-300 flex items-center">
                        {log.actor}
                      </span>
                      {/* Action */}
                      <span className="col-span-2 flex items-center">
                        <span className={`px-2 py-0.5 text-[10px] rounded-lg font-bold border ${
                          log.action.includes('삭제') 
                            ? 'bg-red-50 border-red-100/40 text-red-600 dark:bg-red-950/40 dark:border-red-900 dark:text-red-400'
                            : log.action.includes('복구')
                            ? 'bg-amber-50 border-amber-100/40 text-amber-600 dark:bg-amber-950/40 dark:border-amber-900 dark:text-amber-400'
                            : 'bg-indigo-50 border-indigo-100/40 text-indigo-600 dark:bg-indigo-950/40 dark:border-indigo-900 dark:text-indigo-400'
                        }`}>
                          {log.action}
                        </span>
                      </span>
                      {/* Details */}
                      <span className="col-span-4 text-slate-600 dark:text-zinc-350 break-all leading-tight pr-1 font-medium">
                        {log.details}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Quick Notice */}
          <div className="p-4 bg-slate-50/40 border border-slate-100 rounded-2xl text-xs text-slate-500 flex items-start gap-2.5 dark:bg-zinc-950/20 dark:border-zinc-800/80 dark:text-zinc-450">
            <Info className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-extrabold block mb-0.5 text-slate-700 dark:text-zinc-300 font-display">투명한 개방형 위키 운영 원칙</span>
              본 시스템은 임직원의 자율 기여를 촉진하되, 정보의 오용 및 악성 편집에 대응할 수 있도록 사내 계정을 기반으로 모든 생성, 변경, 이력 복구 내역을 서버의 접근 로그에 영구 저장합니다.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
