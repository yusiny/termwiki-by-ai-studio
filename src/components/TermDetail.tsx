import React, { useState } from 'react';
import { Term, TermHistory, Category, UserSession } from '../types';
import MarkdownRenderer from './MarkdownRenderer';
import DiffViewer from './DiffViewer';
import { 
  ArrowLeft, 
  Edit3, 
  Clock, 
  User, 
  Tag, 
  History, 
  FileText, 
  RotateCcw, 
  Trash2, 
  Info,
  ChevronDown,
  ChevronUp,
  GitCommit,
  AlertTriangle,
  Check
} from 'lucide-react';

interface TermDetailProps {
  term: Term;
  historyList: TermHistory[];
  categories: Category[];
  currentUser: UserSession;
  onBack: () => void;
  onEdit: (id: string) => void;
  onRollback: (termId: string, targetVersion: number) => void;
  onDeleteTerm: (id: string) => void;
}

type TabType = 'description' | 'history';

export default function TermDetail({
  term,
  historyList,
  categories,
  currentUser,
  onBack,
  onEdit,
  onRollback,
  onDeleteTerm,
}: TermDetailProps) {
  const [activeTab, setActiveTab] = useState<TabType>('description');
  const [expandedHistoryId, setExpandedHistoryId] = useState<string | null>(null);
  const [showDiffId, setShowDiffId] = useState<string | null>(null);

  // Get all history items for this term sorted by version desc
  const termHistory = historyList
    .filter((h) => h.termId === term.id)
    .sort((a, b) => b.version - a.version);

  const termCategory = categories.find((c) => c.id === term.category);

  const toggleHistoryExpand = (histId: string) => {
    setExpandedHistoryId(expandedHistoryId === histId ? null : histId);
    setShowDiffId(null);
  };

  const handleRollbackClick = (version: number) => {
    if (version === term.version) {
      alert('이미 최신 버전입니다.');
      return;
    }
    if (window.confirm(`정말로 이 용어 데이터를 [버전 ${version}] 상태로 되돌리시겠습니까?\n이 행위는 새로운 버전(${term.version + 1})으로 저장되며 이력에 기록됩니다.`)) {
      onRollback(term.id, version);
      setActiveTab('description');
    }
  };

  const handleDeleteClick = () => {
    if (window.confirm(`[경고] 정말로 이 용어(${term.name})를 전사 시스템에서 강제 삭제하시겠습니까?\n삭제 이력과 로그가 적재되며, 데이터 복구는 시스템 백업을 통해서만 가능합니다.`)) {
      onDeleteTerm(term.id);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-100/10 overflow-hidden dark:bg-zinc-900 dark:border-zinc-800/80 animate-fade-in">
      
      {/* 1. Detail Header / Title Area */}
      <div className="px-6 py-6 bg-slate-50/40 border-b border-slate-150/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 dark:bg-zinc-900 dark:border-zinc-850">
        <div className="flex items-start gap-4">
          <button
            onClick={onBack}
            className="p-2.5 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-900 rounded-xl border border-slate-200/80 hover:border-slate-300 transition-all shrink-0 mt-0.5 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-750 dark:hover:text-zinc-200 dark:border-zinc-700/80"
            title="목록으로 이동"
            id="btn-detail-back"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] px-2.5 py-0.5 bg-indigo-50 text-indigo-600 font-bold rounded-lg uppercase tracking-wider dark:bg-indigo-950/40 dark:text-indigo-400 border border-indigo-100/30">
                {termCategory?.name.split(' (')[0] || '기타'}
              </span>
              <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-300" />
                버전 {term.version}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-zinc-100 flex flex-wrap items-baseline gap-2 font-display">
              <span>{term.name}</span>
              {term.fullName && (
                <span className="text-xs sm:text-sm font-semibold text-slate-400 dark:text-zinc-500 font-sans">
                  {term.fullName}
                </span>
              )}
            </h2>
          </div>
        </div>

        {/* Action Buttons: Edit & Admin Delete */}
        <div className="flex items-center gap-2 sm:self-center">
          <button
            onClick={() => onEdit(term.id)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center gap-1.5 shadow-md shadow-indigo-600/10 transition-all cursor-pointer"
            id="btn-detail-edit"
          >
            <Edit3 className="w-3.5 h-3.5" />
            편집하기
          </button>
          
          {currentUser.role === 'admin' && (
            <button
              onClick={handleDeleteClick}
              className="p-2.5 hover:bg-red-50 hover:text-red-600 text-slate-400 rounded-xl border border-transparent hover:border-red-100 transition-all dark:hover:bg-red-950/30 dark:hover:text-red-400 dark:hover:border-red-900"
              title="관리자 권한 강제 삭제"
              id="btn-detail-delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Navigation Tabs */}
      <div className="flex border-b border-slate-100 dark:border-zinc-800/80 bg-white dark:bg-zinc-900">
        <button
          onClick={() => setActiveTab('description')}
          className={`flex-1 sm:flex-none px-6 py-4 text-xs font-bold border-b-2 transition-all flex items-center justify-center gap-2 ${
            activeTab === 'description'
              ? 'border-indigo-600 text-indigo-600 dark:border-indigo-500 dark:text-indigo-400'
              : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200'
          }`}
          id="tab-btn-description"
        >
          <FileText className="w-4 h-4" />
          상세 설명
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 sm:flex-none px-6 py-4 text-xs font-bold border-b-2 transition-all flex items-center justify-center gap-2 ${
            activeTab === 'history'
              ? 'border-indigo-600 text-indigo-600 dark:border-indigo-500 dark:text-indigo-400'
              : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200'
          }`}
          id="tab-btn-history"
        >
          <History className="w-4 h-4" />
          변경 이력
          <span className="ml-1 text-[10px] px-1.5 py-0.2 bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400 rounded font-mono">
            {termHistory.length}
          </span>
        </button>
      </div>

      {/* 3. Tab Content Area */}
      <div className="p-6">
        
        {/* Tab 1: Description View */}
        {activeTab === 'description' && (
          <div className="space-y-6">
            <div className="bg-slate-50/30 p-6 rounded-2xl border border-slate-100 dark:bg-zinc-950/20 dark:border-zinc-800/60 font-sans">
              <MarkdownRenderer content={term.description} />
            </div>

            {/* Tags and Author Meta */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-5 border-t border-slate-100 dark:border-zinc-800 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-slate-400 flex items-center gap-1 font-bold dark:text-zinc-500">
                  <Tag className="w-3.5 h-3.5" />
                  연관 태그:
                </span>
                {term.tags.length === 0 ? (
                  <span className="text-slate-400">등록된 태그가 없습니다.</span>
                ) : (
                  term.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 bg-slate-50 border border-slate-200/60 rounded text-slate-600 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300 font-bold"
                    >
                      #{tag}
                    </span>
                  ))
                )}
              </div>

              <div className="text-slate-400 flex flex-wrap items-center gap-4 sm:justify-end dark:text-zinc-500">
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  최종 수정: <span className="font-bold text-slate-600 dark:text-zinc-300 ml-0.5">{term.updater}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {new Date(term.updatedAt).toLocaleDateString()} {new Date(term.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: History (Version Control) View */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            
            <div className="flex items-start gap-2.5 p-4 bg-indigo-50/50 rounded-xl border border-indigo-100/30 text-xs text-indigo-800 dark:bg-indigo-950/20 dark:border-indigo-900/40 dark:text-indigo-300">
              <Info className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block mb-0.5 font-display">변경 이력 및 되돌리기 가이드</span>
                이 용어에 가해진 모든 수정 사항이 버전별로 투명하게 기록됩니다. 
                잘못된 정보로 왜곡되었을 경우 우측의 <strong>되돌리기(Rollback)</strong>를 누르면 특정 과거 버전의 데이터를 다시 복원할 수 있습니다.
              </div>
            </div>

            {/* List of Versions */}
            <div className="space-y-3">
              {termHistory.map((hist, index) => {
                const isExpanded = expandedHistoryId === hist.id;
                const isLatest = hist.version === term.version;
                
                // We want to fetch the previous version description for Diff.
                // Since termHistory is sorted version desc (e.g. 3, 2, 1)
                // The version directly below this would be the next one in the array (e.g. index + 1)
                const prevHist = termHistory[index + 1];
                const prevDescription = prevHist ? prevHist.description : ''; 

                const showDiff = showDiffId === hist.id;

                return (
                  <div
                    key={hist.id}
                    className={`border rounded-xl transition-all ${
                      isExpanded
                        ? 'border-indigo-100 bg-slate-50/10 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40'
                        : 'border-slate-100 hover:border-slate-200 dark:border-zinc-800/80 dark:hover:border-zinc-700'
                    }`}
                  >
                    {/* Collapsible Trigger Item */}
                    <div
                      onClick={() => toggleHistoryExpand(hist.id)}
                      className="p-4 flex items-center justify-between gap-4 cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded-lg border ${
                          isLatest 
                            ? 'bg-indigo-50 border-indigo-100 text-indigo-600 dark:bg-indigo-950/40 dark:border-indigo-900' 
                            : 'bg-white border-slate-100 text-slate-400 dark:bg-zinc-800 dark:border-zinc-700'
                        }`}>
                          <GitCommit className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold text-slate-800 dark:text-zinc-200">
                              버전 {hist.version}
                            </span>
                            {isLatest && (
                              <span className="text-[9px] px-1.5 py-0.2 bg-indigo-100 text-indigo-700 font-bold rounded dark:bg-indigo-950 dark:text-indigo-400">
                                CURRENT
                              </span>
                            )}
                          </div>
                          
                          <div className="text-[10px] text-slate-400 flex flex-wrap items-center gap-x-2.5 mt-0.5 dark:text-zinc-500">
                            <span>수정자: <strong>{hist.updater}</strong></span>
                            <span>•</span>
                            <span>{new Date(hist.updatedAt).toLocaleDateString()} {new Date(hist.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                        </div>
                      </div>

                      {/* Right Action Trigger / Arrow */}
                      <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                        {/* Rollback button (visible to all authorized in wiki but customized next to prior version) */}
                        {!isLatest && (
                          <button
                            onClick={() => handleRollbackClick(hist.version)}
                            className="bg-amber-50 hover:bg-amber-100 text-amber-700 text-[10px] font-bold px-2.5 py-1.5 rounded-lg border border-amber-200/60 flex items-center gap-1 transition-colors dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900 cursor-pointer"
                            title="이전 데이터를 기반으로 롤백 생성"
                            id={`btn-rollback-v${hist.version}`}
                          >
                            <RotateCcw className="w-3 h-3" />
                            롤백
                          </button>
                        )}

                        <div 
                          onClick={() => toggleHistoryExpand(hist.id)}
                          className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </div>
                      </div>
                    </div>

                    {/* Collapsible Expanded Content */}
                    {isExpanded && (
                      <div className="p-4 border-t border-slate-100 bg-white/50 rounded-b-xl dark:border-zinc-800 space-y-4">
                        {/* Edit Reason Box */}
                        <div className="p-3 bg-amber-50/40 border border-amber-100/40 rounded-lg text-xs text-amber-950 dark:bg-amber-950/10 dark:border-amber-900/30 dark:text-amber-300">
                          <span className="font-bold block text-[10px] text-amber-600 dark:text-amber-400 mb-0.5 uppercase tracking-wider">
                            📝 수정 사유 (Edit Reason)
                          </span>
                          <p className="font-medium italic">
                            "{hist.editReason || '등록된 사유가 없습니다.'}"
                          </p>
                        </div>

                        {/* Toggles for View Content vs View Diff */}
                        <div className="flex gap-2">
                          <button
                            onClick={() => setShowDiffId(null)}
                            className={`text-xs px-2.5 py-1.5 rounded-lg font-bold border transition-colors ${
                              showDiffId !== hist.id
                                ? 'bg-indigo-50 border-indigo-250 text-indigo-700 dark:bg-indigo-950/30 dark:border-indigo-900 dark:text-indigo-400'
                                : 'bg-white border-slate-200 text-slate-500 hover:text-slate-700 dark:bg-zinc-800 dark:border-zinc-700'
                            }`}
                          >
                            버전 본문 전체보기
                          </button>
                          {hist.version > 1 && (
                            <button
                              onClick={() => setShowDiffId(hist.id)}
                              className={`text-xs px-2.5 py-1.5 rounded-lg font-bold border transition-colors ${
                                showDiffId === hist.id
                                  ? 'bg-indigo-50 border-indigo-250 text-indigo-700 dark:bg-indigo-950/30 dark:border-indigo-900 dark:text-indigo-400'
                                  : 'bg-white border-slate-200 text-slate-500 hover:text-slate-700 dark:bg-zinc-800 dark:border-zinc-700'
                              }`}
                            >
                              이전 버전 대비 변경 사항 (Diff)
                            </button>
                          )}
                        </div>

                        {/* Rendering content based on toggles */}
                        {showDiffId === hist.id && hist.version > 1 ? (
                          <div className="space-y-1.5">
                            <span className="text-[10px] font-bold text-slate-400 dark:text-zinc-500">
                              버전 {hist.version - 1} ➔ 버전 {hist.version} 변경점:
                            </span>
                            <DiffViewer oldText={prevDescription} newText={hist.description} />
                          </div>
                        ) : (
                          <div className="p-4 border border-slate-100 rounded-lg bg-slate-50/50 dark:border-zinc-850 dark:bg-zinc-950/40">
                            <MarkdownRenderer content={hist.description} />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
