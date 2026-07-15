import React, { useState, useEffect } from 'react';
import { Term, Category, UserSession } from '../types';
import MarkdownRenderer from './MarkdownRenderer';
import { 
  X, 
  Save, 
  HelpCircle, 
  Heading, 
  Bold, 
  List, 
  Quote, 
  Code, 
  Eye, 
  Edit2, 
  Tag, 
  ArrowLeft,
  AlertCircle
} from 'lucide-react';

interface TermFormProps {
  termToEdit?: Term;
  categories: Category[];
  currentUser: UserSession;
  prefilledName?: string;
  onSave: (data: {
    name: string;
    fullName: string;
    description: string;
    category: string;
    tags: string[];
    editReason: string;
  }) => void;
  onCancel: () => void;
}

type ModeType = 'write' | 'preview';

export default function TermForm({
  termToEdit,
  categories,
  currentUser,
  prefilledName = '',
  onSave,
  onCancel,
}: TermFormProps) {
  const [name, setName] = useState('');
  const [fullName, setFullName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [editReason, setEditReason] = useState('');
  const [editorMode, setEditorMode] = useState<ModeType>('write');
  const [error, setError] = useState('');

  // Initial populate
  useEffect(() => {
    if (termToEdit) {
      setName(termToEdit.name);
      setFullName(termToEdit.fullName);
      setDescription(termToEdit.description);
      setCategory(termToEdit.category);
      setTags(termToEdit.tags);
      setEditReason(''); // Force write reason
    } else {
      setName(prefilledName);
      setFullName('');
      setDescription('');
      setCategory(categories[0]?.id || 'system');
      setTags([]);
      setEditReason('최초 용어 등록'); // Default for new creations
    }
  }, [termToEdit, prefilledName, categories]);

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const cleanTag = tagsInput.trim().replace(/#/g, '');
      if (cleanTag && !tags.includes(cleanTag)) {
        setTags([...tags, cleanTag]);
      }
      setTagsInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  // Helper buttons to insert markdown tags
  const insertMarkdownHelper = (prefix: string, suffix: string = '') => {
    const textarea = document.getElementById('term-description-textarea') as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selected = text.substring(start, end);

    const replacement = prefix + (selected || '텍스트') + suffix;
    const newDescription = text.substring(0, start) + replacement + text.substring(end);
    
    setDescription(newDescription);
    
    // Focus back on text area
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, start + prefix.length + (selected || '텍스트').length);
    }, 50);
  };

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('용어명(약어)을 입력해 주세요.');
      return;
    }
    if (!description.trim()) {
      setError('용어의 상세 설명을 작성해 주세요.');
      return;
    }
    if (termToEdit && !editReason.trim()) {
      setError('수정 사유는 필수 입력 사항입니다. 기존 내용 대비 어떠한 내용이 변경되었는지 입력해 주세요.');
      return;
    }

    onSave({
      name: name.trim(),
      fullName: fullName.trim(),
      description: description.trim(),
      category,
      tags,
      editReason: editReason.trim(),
    });
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-100/10 overflow-hidden dark:bg-zinc-900 dark:border-zinc-800/80 animate-fade-in">
      
      {/* Form Header */}
      <div className="px-6 py-6 bg-slate-50/40 border-b border-slate-150/80 flex items-center justify-between dark:bg-zinc-900 dark:border-zinc-850">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="p-2.5 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-900 rounded-xl border border-slate-200/80 hover:border-slate-300 transition-all shrink-0 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-750 dark:hover:text-zinc-250 dark:border-zinc-700/80"
            title="취소 및 돌아가기"
            id="btn-form-cancel-arrow"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg font-black text-slate-950 dark:text-zinc-150 font-display">
              {termToEdit ? `[편집] ${termToEdit.name} 용어 정보 수정` : '새로운 사내 용어 및 약어 등록'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-zinc-450 mt-0.5">
              {termToEdit 
                ? '정보 수정 시 이전 기록은 변경 이력(History)에 모두 남게 되며, 언제든 복구할 수 있습니다.' 
                : '신입 사원들의 온보딩을 가속화할 수 있도록 사내 지식을 나누어 주세요.'}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSaveSubmit} className="p-6 space-y-6">
        
        {error && (
          <div className="p-4 bg-red-50/50 border border-red-100/50 rounded-2xl text-xs text-red-700 flex items-start gap-2.5 dark:bg-red-950/20 dark:border-red-900/40 dark:text-red-400 animate-pulse">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
            <div>
              <span className="font-extrabold">입력 오류:</span> {error}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Term Name */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 flex items-center gap-1">
              용어명 (Abbreviation / Term)
              <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="예: PSMS, ERP, 패밀리데이 등"
              disabled={!!termToEdit}
              className="w-full text-sm px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 bg-white dark:bg-zinc-950 dark:border-zinc-800 dark:text-white disabled:bg-slate-50 dark:disabled:bg-zinc-900/40 dark:disabled:text-zinc-600 transition-all font-semibold"
            />
            {termToEdit && (
              <span className="text-[10px] text-slate-400 block mt-1 dark:text-zinc-500">
                기존에 등록된 용어의 고유 식별 명칭은 임의로 수정할 수 없습니다.
              </span>
            )}
          </div>

          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300">
              약어 원어 (Full Name / Original Name)
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="예: Partner Service Management System"
              className="w-full text-sm px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 bg-white dark:bg-zinc-950 dark:border-zinc-800 dark:text-white transition-all font-semibold"
            />
          </div>
        </div>

        {/* Category Selector Grid */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300">
            카테고리 분류 (F-2)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {categories.map((cat) => (
              <label
                key={cat.id}
                className={`p-4 border rounded-2xl flex items-center gap-3 cursor-pointer transition-all ${
                  category === cat.id
                    ? 'border-indigo-600 bg-indigo-50/20 shadow-sm dark:border-indigo-500 dark:bg-indigo-950/25'
                    : 'border-slate-150 hover:border-slate-250 bg-white dark:bg-zinc-950 dark:border-zinc-800/80 dark:hover:border-zinc-750'
                }`}
              >
                <input
                  type="radio"
                  name="category"
                  value={cat.id}
                  checked={category === cat.id}
                  onChange={() => setCategory(cat.id)}
                  className="sr-only"
                />
                <div className={`p-2 rounded-xl transition-colors ${
                  category === cat.id 
                    ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400' 
                    : 'bg-slate-50 text-slate-400 dark:bg-zinc-900'
                }`}>
                  <Tag className="w-4 h-4" />
                </div>
                <div className="text-left space-y-0.5">
                  <span className="text-xs font-bold text-slate-900 block dark:text-zinc-200 font-display">
                    {cat.name.split(' (')[0]}
                  </span>
                  <span className="text-[10px] text-slate-400 block dark:text-zinc-500 font-sans">
                    {cat.name.includes('(') ? cat.name.split('(')[1].replace(')', '') : ''}
                  </span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Dynamic Tags Input */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300">
            연관 검색 태그 추가
          </label>
          <div className="p-3 border border-slate-200 rounded-2xl bg-white dark:bg-zinc-950 dark:border-zinc-800 flex flex-wrap items-center gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 bg-indigo-50 text-indigo-700 font-bold rounded-lg border border-indigo-100/35 dark:bg-indigo-950/30 dark:text-indigo-450 dark:border-indigo-900/60"
              >
                #{tag}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  className="hover:text-indigo-950 hover:bg-indigo-100 dark:hover:bg-indigo-900/80 p-0.5 rounded-full transition-colors cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              onKeyDown={handleAddTag}
              placeholder="태그를 입력하고 Enter 또는 쉼표(,)를 입력해 추가..."
              className="flex-1 text-xs px-2 py-1 bg-transparent border-none focus:outline-none dark:text-white"
            />
          </div>
          <span className="text-[10px] text-slate-400 block mt-1 dark:text-zinc-500">
            태그 클릭으로 연동 필터링되며, 용어집 검색 대상으로 연계되어 가중 탐색됩니다.
          </span>
        </div>

        {/* Easy markdown / WYSIWYG Editor section */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-zinc-800">
            <label className="text-xs font-bold text-slate-700 dark:text-zinc-300 flex items-center gap-1">
              용어 상세 설명 기재 (F-3)
              <span className="text-red-500">*</span>
            </label>
            
            {/* Editor vs Preview Mode tabs */}
            <div className="flex gap-1 bg-slate-50 p-1 rounded-xl dark:bg-zinc-950/80 border border-slate-100 dark:border-zinc-850">
              <button
                type="button"
                onClick={() => setEditorMode('write')}
                className={`text-[10px] font-bold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                  editorMode === 'write'
                    ? 'bg-white text-indigo-600 shadow-sm dark:bg-zinc-800 dark:text-zinc-200'
                    : 'text-slate-500 hover:text-slate-900 dark:text-zinc-450'
                }`}
              >
                <Edit2 className="w-3 h-3" />
                에디터 작성
              </button>
              <button
                type="button"
                onClick={() => setEditorMode('preview')}
                className={`text-[10px] font-bold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                  editorMode === 'preview'
                    ? 'bg-white text-indigo-600 shadow-sm dark:bg-zinc-800 dark:text-zinc-200'
                    : 'text-slate-500 hover:text-slate-900 dark:text-zinc-450'
                }`}
              >
                <Eye className="w-3 h-3" />
                실시간 미리보기
              </button>
            </div>
          </div>

          {editorMode === 'write' ? (
            <div className="space-y-2">
              {/* Easy formatting bar (Markdown helper buttons) */}
              <div className="flex flex-wrap items-center gap-1 bg-slate-50/50 p-1.5 rounded-xl dark:bg-zinc-950/40 border border-slate-100/60 dark:border-zinc-850">
                <button
                  type="button"
                  onClick={() => insertMarkdownHelper('### ')}
                  className="p-1.5 hover:bg-white hover:text-slate-900 rounded-lg text-slate-500 hover:shadow-sm transition-all dark:hover:bg-zinc-800 dark:text-zinc-400"
                  title="제목 스타일 (h3)"
                >
                  <Heading className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdownHelper('**', '**')}
                  className="p-1.5 hover:bg-white hover:text-slate-900 rounded-lg text-slate-500 hover:shadow-sm transition-all dark:hover:bg-zinc-800 dark:text-zinc-400"
                  title="굵은 글씨 (Bold)"
                >
                  <Bold className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdownHelper('* ')}
                  className="p-1.5 hover:bg-white hover:text-slate-900 rounded-lg text-slate-500 hover:shadow-sm transition-all dark:hover:bg-zinc-800 dark:text-zinc-400"
                  title="글머리 기호 (List)"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdownHelper('> ')}
                  className="p-1.5 hover:bg-white hover:text-slate-900 rounded-lg text-slate-500 hover:shadow-sm transition-all dark:hover:bg-zinc-800 dark:text-zinc-400"
                  title="인용구 (Quote)"
                >
                  <Quote className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdownHelper('`', '`')}
                  className="p-1.5 hover:bg-white hover:text-slate-900 rounded-lg text-slate-500 hover:shadow-sm transition-all dark:hover:bg-zinc-800 dark:text-zinc-400"
                  title="인라인 코드"
                >
                  <Code className="w-3.5 h-3.5" />
                </button>
              </div>

              <textarea
                id="term-description-textarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="마크다운(Markdown)을 지원합니다. 회사 내부 접속 가이드나 자주 묻는 질문(FAQ) 양식을 채워 주시면 신입사원들에게 아주 큰 도움이 됩니다."
                rows={10}
                className="w-full text-sm p-4 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-zinc-950 dark:border-zinc-800 dark:text-white font-sans"
              />
            </div>
          ) : (
            <div className="p-6 border border-dashed border-slate-200 bg-slate-50/20 rounded-2xl max-h-[360px] overflow-y-auto dark:border-zinc-800 dark:bg-zinc-950/20 font-sans">
              {description.trim() ? (
                <MarkdownRenderer content={description} />
              ) : (
                <span className="text-xs text-slate-400 italic">설명 창에 작성 중인 내용이 여기에 실시간 렌더링되어 노출됩니다.</span>
              )}
            </div>
          )}
        </div>

        {/* Edit Reason: REQUIRED only if edit exist term */}
        <div className="p-5 bg-slate-50/40 border border-slate-100 rounded-2xl dark:bg-zinc-950/30 dark:border-zinc-800/80">
          <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-1.5 flex items-center gap-1">
            수정 사유 및 기여 요약 (Edit Reason / Commit Message)
            <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={editReason}
            onChange={(e) => setEditReason(e.target.value)}
            placeholder={
              termToEdit 
                ? "예: 오타 수정, 비정기 갱신 가이드라인 FAQ 추가, 접속 주소 업데이트 등" 
                : "예: 최초 용어 등록"
            }
            className="w-full text-xs px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 bg-white dark:bg-zinc-950 dark:border-zinc-800 dark:text-white font-semibold"
          />
          <span className="text-[10px] text-slate-400 block mt-1 dark:text-zinc-500">
            임직원 집단지성으로 데이터가 무분별하게 훼손되지 않고 협업할 수 있도록, 변경 취지를 정성 들여 기록해 주세요.
          </span>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-zinc-800">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 text-xs font-bold text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-xl border border-slate-200/60 hover:border-slate-300 transition-all cursor-pointer dark:text-zinc-400 dark:border-zinc-800 dark:hover:bg-zinc-800"
          >
            작성 취소
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl flex items-center gap-1.5 shadow-md shadow-indigo-600/10 transition-all cursor-pointer"
            id="btn-form-save"
          >
            <Save className="w-4 h-4" />
            저장 및 게시하기
          </button>
        </div>

      </form>
    </div>
  );
}
