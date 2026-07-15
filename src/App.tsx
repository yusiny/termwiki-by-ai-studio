import { useState, useEffect } from 'react';
import { Term, TermHistory, Category, UserSession, AdminLog } from './types';
import { 
  INITIAL_CATEGORIES, 
  INITIAL_TERMS, 
  INITIAL_HISTORY, 
  INITIAL_ADMIN_LOGS, 
  SIMULATED_USERS 
} from './data';

import Navbar from './components/Navbar';
import MainDashboard from './components/MainDashboard';
import TermDetail from './components/TermDetail';
import TermForm from './components/TermForm';
import AdminPanel from './components/AdminPanel';
import { Shield, BookOpen, Info } from 'lucide-react';

export default function App() {
  // --- 1. Persistent State Initialization ---
  const [currentUser, setCurrentUser] = useState<UserSession>(SIMULATED_USERS[0]); // Default to '김철수' (newbie)
  
  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('wiki_categories');
    if (saved) {
      const parsed = JSON.parse(saved) as Category[];
      const hasRichCategories = parsed.some((c) => c.description.includes('SSO'));
      if (hasRichCategories) {
        return parsed;
      }
    }
    return INITIAL_CATEGORIES;
  });

  const [terms, setTerms] = useState<Term[]>(() => {
    const saved = localStorage.getItem('wiki_terms');
    if (saved) {
      const parsed = JSON.parse(saved) as Term[];
      const hasRichTerms = parsed.some((t) => t.id === 'term-grpc' || t.id === 'term-sso' || t.id === 'term-msa');
      if (hasRichTerms) {
        return parsed;
      }
    }
    return INITIAL_TERMS;
  });

  const [historyList, setHistoryList] = useState<TermHistory[]>(() => {
    const saved = localStorage.getItem('wiki_history');
    if (saved) {
      const parsed = JSON.parse(saved) as TermHistory[];
      const hasRichHistory = parsed.some((h) => h.termId === 'term-grpc' || h.termId === 'term-sso' || h.termId === 'term-msa');
      if (hasRichHistory) {
        return parsed;
      }
    }
    return INITIAL_HISTORY;
  });

  const [adminLogs, setAdminLogs] = useState<AdminLog[]>(() => {
    const saved = localStorage.getItem('wiki_admin_logs');
    if (saved) {
      const parsed = JSON.parse(saved) as AdminLog[];
      const hasRichLogs = parsed.some((l) => l.actor.includes('박민수') && l.details.includes('gRPC'));
      if (hasRichLogs) {
        return parsed;
      }
    }
    return INITIAL_ADMIN_LOGS;
  });

  // --- 2. Navigation & UI View States ---
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [prefilledTermName, setPrefilledTermName] = useState('');

  // --- 3. Sync to localStorage ---
  useEffect(() => {
    localStorage.setItem('wiki_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('wiki_terms', JSON.stringify(terms));
  }, [terms]);

  useEffect(() => {
    localStorage.setItem('wiki_history', JSON.stringify(historyList));
  }, [historyList]);

  useEffect(() => {
    localStorage.setItem('wiki_admin_logs', JSON.stringify(adminLogs));
  }, [adminLogs]);

  // --- 4. State Handlers ---

  const handleUserChange = (newUser: UserSession) => {
    setCurrentUser(newUser);
    // If switched to user who is not an admin, turn off admin panel views
    if (newUser.role !== 'admin') {
      setShowAdminPanel(false);
    }

    // Add log for simulation visibility
    const newLog: AdminLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: `${newUser.name} (시뮬레이터)`,
      action: '계정 전환',
      details: `${newUser.department} 계정으로 사내 인트라넷 권한 변경됨.`,
    };
    setAdminLogs((prev) => [newLog, ...prev]);
  };

  const handleSelectCategory = (catId: string | null) => {
    setSelectedCategoryId(catId);
    setSelectedTag(null); // Clear tag if category is chosen
    setSelectedTermId(null);
    setIsEditing(false);
  };

  const handleSelectTag = (tag: string | null) => {
    setSelectedTag(tag);
    setSelectedTermId(null);
    setIsEditing(false);
  };

  const handleSelectTerm = (id: string) => {
    setSelectedTermId(id);
    setIsEditing(false);
    setShowAdminPanel(false);
  };

  const handleAddNewTerm = (prefilledName?: string) => {
    setPrefilledTermName(prefilledName || '');
    setSelectedTermId(null);
    setIsEditing(true);
    setShowAdminPanel(false);
  };

  const handleEditTerm = (id: string) => {
    setSelectedTermId(id);
    setIsEditing(true);
    setShowAdminPanel(false);
  };

  // --- 5. CRUD Core Logic (F-3, F-4, Versioning) ---

  const handleSaveTerm = (formData: {
    name: string;
    fullName: string;
    description: string;
    category: string;
    tags: string[];
    editReason: string;
  }) => {
    const timestamp = new Date().toISOString();

    if (selectedTermId) {
      // --- EDITING EXISTING TERM (F-3) ---
      const existingTerm = terms.find((t) => t.id === selectedTermId);
      if (!existingTerm) return;

      const nextVersion = existingTerm.version + 1;

      // 1. Create a historical copy of the NEW state with its edit reason
      const historyRecord: TermHistory = {
        id: `hist-${Date.now()}`,
        termId: existingTerm.id,
        version: nextVersion,
        name: formData.name,
        fullName: formData.fullName,
        description: formData.description,
        category: formData.category,
        tags: formData.tags,
        updatedAt: timestamp,
        updater: currentUser.name,
        editReason: formData.editReason,
      };

      // 2. Update the main Term record
      const updatedTerms = terms.map((t) => {
        if (t.id === selectedTermId) {
          return {
            ...t,
            fullName: formData.fullName,
            description: formData.description,
            category: formData.category,
            tags: formData.tags,
            updatedAt: timestamp,
            updater: currentUser.name,
            version: nextVersion,
          };
        }
        return t;
      });

      // 3. Update active states
      setTerms(updatedTerms);
      setHistoryList((prev) => [historyRecord, ...prev]);

      // 4. Add action log
      const auditLog: AdminLog = {
        id: `log-${Date.now()}`,
        timestamp,
        actor: `${currentUser.name} (${currentUser.department.split(' (')[0]})`,
        action: '용어 수정',
        details: `용어 [${formData.name}]의 설명을 버전 ${nextVersion}으로 수정함. (사유: ${formData.editReason})`,
      };
      setAdminLogs((prev) => [auditLog, ...prev]);
      setIsEditing(false);

    } else {
      // --- REGISTERING NEW TERM (F-1) ---
      // Generate a clean ID matching pattern
      const cleanId = `term-${formData.name.toLowerCase().replace(/[^a-zA-Z0-9_\-]/g, '') || Date.now()}`;
      
      const newTerm: Term = {
        id: cleanId,
        name: formData.name,
        fullName: formData.fullName,
        description: formData.description,
        category: formData.category,
        tags: formData.tags,
        createdAt: timestamp,
        updatedAt: timestamp,
        creator: currentUser.name,
        updater: currentUser.name,
        version: 1,
      };

      // Create history record for version 1
      const historyRecord: TermHistory = {
        id: `hist-${Date.now()}`,
        termId: cleanId,
        version: 1,
        name: formData.name,
        fullName: formData.fullName,
        description: formData.description,
        category: formData.category,
        tags: formData.tags,
        updatedAt: timestamp,
        updater: currentUser.name,
        editReason: formData.editReason || '최초 용어 등록',
      };

      setTerms((prev) => [newTerm, ...prev]);
      setHistoryList((prev) => [historyRecord, ...prev]);

      // Add audit log
      const auditLog: AdminLog = {
        id: `log-${Date.now()}`,
        timestamp,
        actor: `${currentUser.name} (${currentUser.department.split(' (')[0]})`,
        action: '용어 등록',
        details: `신규 용어 [${formData.name}] 등록 완료 (카테고리: ${formData.category})`,
      };
      setAdminLogs((prev) => [auditLog, ...prev]);
      
      // Select the newly created term to show details
      setSelectedTermId(cleanId);
      setIsEditing(false);
    }
  };

  // --- ROLLBACK (F-4) ---
  const handleRollback = (termId: string, targetVersion: number) => {
    const timestamp = new Date().toISOString();
    const termToUpdate = terms.find((t) => t.id === termId);
    if (!termToUpdate) return;

    // Locate the specific historical snapshot
    const snapshot = historyList.find((h) => h.termId === termId && h.version === targetVersion);
    if (!snapshot) return;

    const nextVersion = termToUpdate.version + 1;
    const rollbackReason = `버전 ${targetVersion} 상태로 되돌리기 복구 (수정자: ${currentUser.name})`;

    // 1. Create a new history entry represent this rollback event as the newest version
    const rollbackHistoryRecord: TermHistory = {
      id: `hist-${Date.now()}`,
      termId,
      version: nextVersion,
      name: snapshot.name,
      fullName: snapshot.fullName,
      description: snapshot.description,
      category: snapshot.category,
      tags: snapshot.tags,
      updatedAt: timestamp,
      updater: currentUser.name,
      editReason: rollbackReason,
    };

    // 2. Update the main Term with the snapshotted content
    const updatedTerms = terms.map((t) => {
      if (t.id === termId) {
        return {
          ...t,
          fullName: snapshot.fullName,
          description: snapshot.description,
          category: snapshot.category,
          tags: snapshot.tags,
          updatedAt: timestamp,
          updater: currentUser.name,
          version: nextVersion,
        };
      }
      return t;
    });

    setTerms(updatedTerms);
    setHistoryList((prev) => [rollbackHistoryRecord, ...prev]);

    // 3. Add system log
    const auditLog: AdminLog = {
      id: `log-${Date.now()}`,
      timestamp,
      actor: `${currentUser.name} (${currentUser.department.split(' (')[0]})`,
      action: '이전 버전 복구',
      details: `용어 [${termToUpdate.name}]의 데이터를 과거 [버전 ${targetVersion}] 상태로 롤백 복구함.`,
    };
    setAdminLogs((prev) => [auditLog, ...prev]);
  };

  // --- SYSTEM ADMIN ACTIONS ---

  const handleDeleteTerm = (id: string) => {
    const termToDelete = terms.find((t) => t.id === id);
    if (!termToDelete) return;

    const timestamp = new Date().toISOString();

    // 1. Filter out from main terms and histories
    setTerms((prev) => prev.filter((t) => t.id !== id));
    setHistoryList((prev) => prev.filter((h) => h.termId !== id));

    // 2. Add audit log
    const auditLog: AdminLog = {
      id: `log-${Date.now()}`,
      timestamp,
      actor: `${currentUser.name} (시스템 관리자)`,
      action: '용어 강제 삭제',
      details: `부적절하거나 사용하지 않는 용어 [${termToDelete.name}] 및 전체 이력 데이터 강제 삭제 완료.`,
    };
    setAdminLogs((prev) => [auditLog, ...prev]);

    // Go back to home
    setSelectedTermId(null);
    setIsEditing(false);
  };

  const handleAddCategory = (newCat: Omit<Category, 'id'>) => {
    const cleanId = `cat-${Date.now()}`;
    const categoryRecord: Category = {
      id: cleanId,
      ...newCat,
    };

    setCategories((prev) => [...prev, categoryRecord]);

    // Log action
    const auditLog: AdminLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: `${currentUser.name} (시스템 관리자)`,
      action: '카테고리 추가',
      details: `새로운 용어집 카테고리 [${newCat.name}]가 추가되었습니다.`,
    };
    setAdminLogs((prev) => [auditLog, ...prev]);
  };

  const handleDeleteCategory = (catId: string) => {
    const catToDelete = categories.find((c) => c.id === catId);
    if (!catToDelete) return;

    // 1. Delete category
    setCategories((prev) => prev.filter((c) => c.id !== catId));

    // 2. Move any terms inside this category to the first remaining category to avoid orphaned data
    const firstRemaining = categories.find((c) => c.id !== catId)?.id || 'system';
    setTerms((prev) => 
      prev.map((t) => (t.category === catId ? { ...t, category: firstRemaining } : t))
    );

    // 3. Log action
    const auditLog: AdminLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: `${currentUser.name} (시스템 관리자)`,
      action: '카테고리 삭제',
      details: `카테고리 [${catToDelete.name}]가 삭제되었으며, 해당 분류 아래 속해있던 용어들은 기본 카테고리로 이전되었습니다.`,
    };
    setAdminLogs((prev) => [auditLog, ...prev]);
  };

  const handleGoHome = () => {
    setSelectedCategoryId(null);
    setSelectedTag(null);
    setSelectedTermId(null);
    setIsEditing(false);
    setShowAdminPanel(false);
  };

  // Find the selected term
  const activeTerm = terms.find((t) => t.id === selectedTermId);

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col text-slate-800 dark:bg-zinc-950 dark:text-zinc-200">
      
      {/* Dynamic Header & Employee Role Switcher */}
      <Navbar
        currentUser={currentUser}
        onUserChange={handleUserChange}
        showAdminLogs={showAdminPanel}
        onToggleAdminLogs={setShowAdminPanel}
        onGoHome={handleGoHome}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Admin Panel View */}
        {showAdminPanel && currentUser.role === 'admin' ? (
          <AdminPanel
            categories={categories}
            adminLogs={adminLogs}
            currentUser={currentUser}
            onAddCategory={handleAddCategory}
            onDeleteCategory={handleDeleteCategory}
            onClose={() => setShowAdminPanel(false)}
          />
        ) : isEditing ? (
          /* Editor Form (Add/Edit) View */
          <TermForm
            termToEdit={activeTerm}
            categories={categories}
            currentUser={currentUser}
            prefilledName={prefilledTermName}
            onSave={handleSaveTerm}
            onCancel={() => {
              setIsEditing(false);
              setPrefilledTermName('');
            }}
          />
        ) : activeTerm ? (
          /* Term Detail View with History and Rollback */
          <TermDetail
            term={activeTerm}
            historyList={historyList}
            categories={categories}
            currentUser={currentUser}
            onBack={() => setSelectedTermId(null)}
            onEdit={handleEditTerm}
            onRollback={handleRollback}
            onDeleteTerm={handleDeleteTerm}
          />
        ) : (
          /* Main Dashboard: Search, Categories, Timelines */
          <MainDashboard
            terms={terms}
            categories={categories}
            selectedCategory={selectedCategoryId}
            selectedTag={selectedTag}
            onSelectCategory={handleSelectCategory}
            onSelectTag={handleSelectTag}
            onSelectTerm={handleSelectTerm}
            onAddNewTerm={handleAddNewTerm}
          />
        )}
      </main>

      {/* Intranet Footer */}
      <footer className="bg-white border-t border-gray-100 py-6 dark:bg-zinc-900 dark:border-zinc-800 text-center text-xs text-gray-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-indigo-400" />
            <span className="font-semibold text-gray-500">사내 보안 규정 준수</span>
            <span>•</span>
            <span>본 정보시스템은 전사 원격 보안망(VPN) 내부에서만 활용 가능합니다.</span>
          </div>
          <div className="text-gray-400">
            © 2026 사내 임직원 집단지성 위키 사전. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
