import React, { useState } from 'react';
import { Term, Category } from '../types';
import { CategoryIcon } from './AdminPanel';
import { 
  Search, 
  Plus, 
  Clock, 
  Sparkles, 
  Tag, 
  ChevronRight, 
  X,
  HelpCircle,
  TrendingUp,
  FileEdit,
  ArrowRight
} from 'lucide-react';

interface MainDashboardProps {
  terms: Term[];
  categories: Category[];
  selectedCategory: string | null;
  selectedTag: string | null;
  onSelectCategory: (catId: string | null) => void;
  onSelectTag: (tag: string | null) => void;
  onSelectTerm: (id: string) => void;
  onAddNewTerm: (prefilledName?: string) => void;
}

export default function MainDashboard({
  terms,
  categories,
  selectedCategory,
  selectedTag,
  onSelectCategory,
  onSelectTag,
  onSelectTerm,
  onAddNewTerm,
}: MainDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // Filtering terms
  const filteredTerms = terms.filter((term) => {
    // 1. Category filter
    if (selectedCategory && term.category !== selectedCategory) {
      return false;
    }
    // 2. Tag filter
    if (selectedTag && !term.tags.includes(selectedTag)) {
      return false;
    }
    // 3. Search query filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      const matchName = term.name.toLowerCase().includes(q);
      const matchFullName = term.fullName.toLowerCase().includes(q);
      const matchDesc = term.description.toLowerCase().includes(q);
      const matchTags = term.tags.some(tag => tag.toLowerCase().includes(q));
      return matchName || matchFullName || matchDesc || matchTags;
    }
    return true;
  });

  // Timelines
  // Sort terms by createdAt desc for Recently Added (limit 4)
  const recentlyAdded = [...terms]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  // Sort terms by updatedAt desc where version > 1 for Recently Updated (limit 4)
  const recentlyUpdated = [...terms]
    .filter(t => t.version > 1)
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 4);

  // Uniq tags list from all terms for a quick cloud
  const allTags = Array.from(new Set(terms.flatMap(t => t.tags))).slice(0, 15);

  const clearAllFilters = () => {
    setSearchQuery('');
    onSelectCategory(null);
    onSelectTag(null);
  };

  const isFilteringActive = searchQuery !== '' || selectedCategory !== null || selectedTag !== null;

  return (
    <div className="space-y-8">
      {/* 1. Giant Search Banner (Clean Minimalism Theme) */}
      <section className="max-w-3xl mx-auto w-full flex flex-col items-center text-center gap-5 py-4 animate-fade-in">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold dark:bg-zinc-900 dark:text-indigo-400 border border-indigo-100/30">
          <Sparkles className="w-3.5 h-3.5" />
          <span>집단지성 사내 지식 위키</span>
        </div>
        
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight dark:text-zinc-100 font-display">
          사내 용어와 약어를 <span className="text-indigo-600">5초 안에</span> 찾으세요.
        </h1>
        
        <p className="text-sm text-slate-500 max-w-lg mx-auto dark:text-zinc-400 leading-relaxed font-sans">
          ERP, SAP, PSMS 등 생소한 전문어들을 검색하고, 실시간 집단지성으로 지식을 함께 나눠 보세요.
        </p>

        {/* Search bar input container */}
        <div className="relative w-full max-w-2xl mt-2" id="search-container">
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="용어, 약어(예: ERP), 원어, 설명 본문 또는 태그 검색..."
            className="w-full h-15 pl-13 pr-12 text-base rounded-2xl border border-slate-200 bg-white text-slate-950 shadow-xl shadow-indigo-500/5 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-100"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Quick Suggest Tags */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs">
          <span className="text-slate-400 font-semibold">추천 검색어:</span>
          {['PSMS', 'SCM', 'ERP', '배포망'].map((tag) => (
            <button
              key={tag}
              onClick={() => setSearchQuery(tag)}
              className="text-indigo-600 font-bold hover:underline transition-colors dark:text-indigo-400"
            >
              #{tag}
            </button>
          ))}
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Category filter cards & Term list */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Active filter badges */}
          {isFilteringActive && (
            <div className="flex items-center justify-between bg-indigo-50/50 p-4 rounded-xl border border-indigo-100/30 dark:bg-indigo-950/20 dark:border-indigo-900/40">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-300">적용된 필터:</span>
                {searchQuery && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 text-indigo-700 font-semibold rounded-lg shadow-sm dark:bg-zinc-800 dark:border-zinc-700 dark:text-indigo-400">
                    검색어: "{searchQuery}"
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSearchQuery('')} />
                  </span>
                )}
                {selectedCategory && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 text-indigo-700 font-semibold rounded-lg shadow-sm dark:bg-zinc-800 dark:border-zinc-700 dark:text-indigo-400">
                    분류: {categories.find(c => c.id === selectedCategory)?.name.split(' (')[0]}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => onSelectCategory(null)} />
                  </span>
                )}
                {selectedTag && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 text-indigo-700 font-semibold rounded-lg shadow-sm dark:bg-zinc-800 dark:border-zinc-700 dark:text-indigo-400">
                    태그: #{selectedTag}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => onSelectTag(null)} />
                  </span>
                )}
              </div>
              <button
                onClick={clearAllFilters}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 flex items-center gap-1 shrink-0"
              >
                초기화
              </button>
            </div>
          )}

          {/* If filtering is NOT active, show Category directory cards */}
          {!isFilteringActive && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 font-display">
                <TrendingUp className="w-3.5 h-3.5 text-slate-400" />
                주요 카테고리
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {categories.map((cat) => {
                  const count = terms.filter(t => t.category === cat.id).length;
                  return (
                    <div
                      key={cat.id}
                      onClick={() => onSelectCategory(cat.id)}
                      className="group p-6 bg-white border border-slate-200/80 rounded-2xl hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/5 cursor-pointer transition-all duration-300 flex flex-col justify-between dark:bg-zinc-900 dark:border-zinc-800/80 dark:hover:border-indigo-950"
                      id={`cat-card-${cat.id}`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 dark:bg-zinc-800 dark:text-zinc-300">
                            <CategoryIcon name={cat.iconName} className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold text-slate-500 bg-slate-50 px-2.5 py-0.5 rounded-lg dark:bg-zinc-800 dark:text-zinc-400">
                            {count}개 용어
                          </span>
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors dark:text-zinc-100 text-sm sm:text-base font-display">
                            {cat.name}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1.5 line-clamp-2 leading-relaxed font-sans">
                            {cat.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-xs font-bold text-indigo-600 mt-5 group-hover:translate-x-1 transition-transform dark:text-indigo-400">
                        전체 용어 보기
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Terminology List Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-1 border-b border-slate-100 dark:border-zinc-800/60">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 font-display">
                <span className="w-1 h-3 bg-indigo-600 rounded-full inline-block"></span>
                {isFilteringActive ? `필터링 결과 (${filteredTerms.length}개)` : `사내 용어 전체 사전 (${terms.length}개)`}
              </h3>
              <button
                onClick={() => onAddNewTerm()}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2 px-4 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shadow-md shadow-indigo-600/10"
                id="btn-add-term-main"
              >
                <Plus className="w-3.5 h-3.5" />
                신규 용어 등록
              </button>
            </div>

            {/* List */}
            {filteredTerms.length === 0 ? (
              /* F-1 NO SEARCH RESULTS FOUND CARD */
              <div className="p-8 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-center space-y-4 dark:bg-zinc-900/40 dark:border-zinc-800" id="no-results-card">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto dark:bg-indigo-950/30 dark:text-indigo-400">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-bold text-slate-800 dark:text-zinc-200">검색 결과가 없습니다</h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
                    "{searchQuery || '해당 필터 조건'}"에 매핑되는 사내 용어 및 약어가 아직 사전 등록되지 않았습니다. 
                    신규 입사 동료들을 위해 직접 등록해서 사내 집단지성 성장에 기여해 보세요!
                  </p>
                </div>
                {searchQuery.trim() && (
                  <button
                    onClick={() => onAddNewTerm(searchQuery)}
                    className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-md transition-all cursor-pointer"
                    id="btn-no-results-register"
                  >
                    <Plus className="w-4 h-4" />
                    "{searchQuery}" 즉시 신규 등록하기
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredTerms.map((term) => (
                  <div
                    key={term.id}
                    onClick={() => onSelectTerm(term.id)}
                    className="p-6 bg-white border border-slate-200/80 rounded-2xl hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 dark:bg-zinc-900 dark:border-zinc-800/80"
                    id={`term-row-${term.id}`}
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-extrabold text-slate-900 dark:text-zinc-100 text-lg tracking-tight font-display animate-fade-in">
                          {term.name}
                        </span>
                        {term.fullName && (
                          <span className="text-xs font-medium text-slate-400 dark:text-zinc-500 max-w-[200px] sm:max-w-none truncate">
                            ({term.fullName})
                          </span>
                        )}
                        <span className="px-2 py-0.5 text-[10px] bg-slate-100 text-slate-600 rounded font-bold uppercase tracking-wider dark:bg-zinc-800 dark:text-zinc-400">
                          {categories.find(c => c.id === term.category)?.name.split(' (')[0]}
                        </span>
                      </div>
                      
                      <p className="text-xs text-slate-500 dark:text-zinc-400 line-clamp-1 leading-relaxed">
                        {term.description.replace(/[#*`\n]/g, ' ').substring(0, 100)}
                      </p>

                      {/* Term tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {term.tags.map((tag) => (
                          <span
                            key={tag}
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectTag(tag);
                            }}
                            className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded border font-bold transition-colors ${
                              selectedTag === tag
                                ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-950/40 dark:border-indigo-900 dark:text-indigo-400'
                                : 'bg-slate-50 border-slate-200/60 text-slate-500 hover:bg-slate-100 dark:bg-zinc-800/40 dark:border-zinc-800 dark:text-zinc-400'
                            }`}
                          >
                            <Tag className="w-2.5 h-2.5 text-slate-400" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0 sm:border-l sm:border-slate-100 sm:pl-5 dark:border-zinc-800">
                      <div className="text-left sm:text-right text-[10px] text-slate-400 space-y-0.5">
                        <div className="flex items-center gap-1 sm:justify-end">
                          <Clock className="w-3 h-3 text-slate-300" />
                          <span>v{term.version}</span>
                        </div>
                        <span className="block text-slate-600 font-bold dark:text-zinc-400">{term.updater}</span>
                        <span className="block">{new Date(term.updatedAt).toLocaleDateString()}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-indigo-400 hidden sm:block" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Popular tags & Timeline of activity */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Quick Tag Cloud */}
          <div className="p-6 bg-white border border-slate-200/80 rounded-2xl dark:bg-zinc-900 dark:border-zinc-800/80 shadow-sm shadow-slate-100/30">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-1.5 font-display">
              <Tag className="w-3.5 h-3.5 text-slate-400" />
              핵심 태그 클라우드
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => onSelectTag(selectedTag === tag ? null : tag)}
                  className={`text-xs px-3 py-1.5 rounded-lg border font-semibold transition-all cursor-pointer ${
                    selectedTag === tag
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/10'
                      : 'bg-slate-50 border-slate-200/60 text-slate-600 hover:bg-slate-100 dark:bg-zinc-800/40 dark:border-zinc-800 dark:text-zinc-300'
                  }`}
                  id={`tag-cloud-${tag}`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>

          {/* Timeline of Recently Added Terms */}
          <div className="p-6 bg-white border border-slate-200/80 rounded-2xl dark:bg-zinc-900 dark:border-zinc-800/80 shadow-sm shadow-slate-100/30">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-1.5 font-display">
              <Plus className="w-3.5 h-3.5 text-emerald-500" />
              최근 등록된 용어
            </h3>
            <div className="relative border-l border-slate-100 pl-4 space-y-4 dark:border-zinc-800">
              {recentlyAdded.map((term) => (
                <div
                  key={term.id}
                  onClick={() => onSelectTerm(term.id)}
                  className="relative group cursor-pointer"
                  id={`recent-add-${term.id}`}
                >
                  {/* Timeline bullet */}
                  <div className="absolute -left-[21.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white dark:border-zinc-900 shadow-sm"></div>
                  
                  <div className="space-y-0.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800 group-hover:text-indigo-600 transition-colors dark:text-zinc-200">
                        {term.name}
                      </span>
                      <span className="text-[9px] text-slate-400 font-mono">
                        {new Date(term.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    {term.fullName && (
                      <p className="text-[10px] text-slate-400 dark:text-zinc-500 truncate max-w-[180px]">
                        {term.fullName}
                      </p>
                    )}
                    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-0.5">
                      <span className="font-semibold text-slate-500">{term.creator}</span>
                      <span className="px-1.5 py-0.2 bg-emerald-50 text-emerald-600 rounded text-[9px] dark:bg-emerald-950/30 dark:text-emerald-400 font-semibold">
                        NEW
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline of Recently Edited/Updated Terms */}
          <div className="p-6 bg-white border border-slate-200/80 rounded-2xl dark:bg-zinc-900 dark:border-zinc-800/80 shadow-sm shadow-slate-100/30">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-1.5 font-display">
              <FileEdit className="w-3.5 h-3.5 text-indigo-500" />
              최근 업데이트 이력
            </h3>
            <div className="relative border-l border-slate-100 pl-4 space-y-4 dark:border-zinc-800">
              {recentlyUpdated.length === 0 ? (
                <div className="text-center text-xs text-slate-400 py-4 dark:text-zinc-500">
                  수정된 용어가 아직 없습니다.
                </div>
              ) : (
                recentlyUpdated.map((term) => (
                  <div
                    key={term.id}
                    onClick={() => onSelectTerm(term.id)}
                    className="relative group cursor-pointer"
                    id={`recent-update-${term.id}`}
                  >
                    {/* Timeline bullet */}
                    <div className="absolute -left-[21.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-indigo-500 border-2 border-white dark:border-zinc-900 shadow-sm"></div>
                    
                    <div className="space-y-0.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800 group-hover:text-indigo-600 transition-colors dark:text-zinc-200 font-display">
                          {term.name}
                        </span>
                        <span className="text-[9px] text-slate-400 font-mono">
                          {new Date(term.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 pt-0.5 justify-between text-[10px] text-slate-400">
                        <div>
                          수정자: <span className="font-semibold text-slate-500">{term.updater}</span>
                        </div>
                        <span className="px-1.5 py-0.2 bg-indigo-50 text-indigo-600 rounded text-[9px] dark:bg-indigo-950/30 dark:text-indigo-400 font-semibold">
                          v{term.version}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
