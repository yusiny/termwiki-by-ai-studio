import { Term, TermHistory, Category, UserSession, AdminLog } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'system',
    name: '시스템 (System)',
    description: '사내 핵심 플랫폼 및 연동 소프트웨어 시스템 (ERP, SAP, PSMS, SSO 등)',
    iconName: 'Cpu',
  },
  {
    id: 'process',
    name: '업무 프로세스 (Process)',
    description: '회사 업무 방식 및 업무 성과 관리, 승인 프로세스 (OKR, KPI, VOC, RACI 등)',
    iconName: 'GitBranch',
  },
  {
    id: 'infrastructure',
    name: '인프라/개발 (Tech/Infra)',
    description: '서버 인프라, 클라우드 환경 및 개발 표준 기술 용어 (CI/CD, gRPC, IaC, MSA 등)',
    iconName: 'Server',
  },
  {
    id: 'culture',
    name: '조직 및 사내 문화 (Org/Culture)',
    description: '조직 명칭, 복리후생 제도 및 고유의 소통/행사 문화 (F-Day, 1on1, R&R 등)',
    iconName: 'Users',
  },
];

export const SIMULATED_USERS: UserSession[] = [
  {
    name: '김철수',
    department: '신입 백엔드 개발자 (플랫폼팀)',
    role: 'user',
  },
  {
    name: '이영희',
    department: '인사 및 조직 문화 담당 (인사팀 과장)',
    role: 'admin',
  },
  {
    name: '박민수',
    department: '인프라 및 보안 아키텍트 (클라우드팀 선임)',
    role: 'admin',
  },
  {
    name: '최아름',
    department: '서비스 기획 및 UX (서비스전략팀 대리)',
    role: 'user',
  },
];

export const INITIAL_TERMS: Term[] = [
  {
    id: 'term-sso',
    name: 'SSO',
    fullName: 'Single Sign-On',
    description: `### 사내 전사 통합 인증 플랫폼 (SSO) 가이드

**SSO(Single Sign-On)**는 임직원이 **단 한 번의 ID/PW 로그인만으로 사내의 모든 인프라 및 소통 플랫폼에 안전하게 자동 로그인할 수 있도록 지원하는 통합 ID 관리 허브**입니다. 우리 회사는 **Okta 및 SAML 2.0 / OAuth 2.0 프로토콜**을 기반으로 커스텀 빌드된 가상 사설 게이트웨이를 사용 중입니다.

---

#### 1. 연동 완료된 주요 시스템 목록
임직원은 계정 활성화 완료 시 아래 시스템에 별도의 비밀번호 입력 없이 즉시 연결됩니다.
*   **협업 도구:** Slack, Google Workspace, Jira, Confluence, Notion Enterprise
*   **ERP/인사망:** 사내 통합 ERP, 전자결재 시스템, 근태 관리 포털
*   **개발망:** GitHub Enterprise, ArgoCD Console, AWS SSO, GCP IAM

---

#### 2. 다중 인증(MFA) 및 보안 규정
외부 원격근무망(VPN)이나 모바일 환경에서 접속하는 경우 보안 강화를 위해 필수적으로 **MFA(Multi-Factor Authentication)**를 통과해야 합니다.

| 디바이스 및 구분 | 사용 프로그램 | 인증 방식 및 절차 |
| :--- | :--- | :--- |
| **모바일 / 원격 접속** | Okta Verify | 푸시 알림 확인 수락 또는 일회성 OTP(6자리) 입력 |
| **맥북 / 사내 PC** | Touch ID | 지문 생체인식 패스워드 대체 솔루션 연동 |

> ⚠️ **중요 경고:** 연속 5회 패스워드 오류 시 사내 계정이 자동 잠금 처리되며, 이 경우 사내 메신저 \`#it-support\` 채널 혹은 정보보안팀 내선번호(119)를 통해 본인 확인 후 잠금을 해제해야 합니다.`,
    category: 'system',
    tags: ['인증', '보안', 'Okta', 'SAML', 'OTP'],
    createdAt: '2026-04-10T09:00:00Z',
    updatedAt: '2026-07-14T10:15:00Z',
    creator: '박민수',
    updater: '박민수',
    version: 2,
  },
  {
    id: 'term-eai',
    name: 'EAI',
    fullName: 'Enterprise Application Integration',
    description: `### 전사 애플리케이션 및 이기종 데이터 연동 표준 (EAI)

**EAI(Enterprise Application Integration)**는 전사에 흩어진 **ERP, 인사 DB, 계약 관리 포털, 결제 정산 게이트웨이 등의 시스템 간 데이터를 실시간 및 비동기 배치 형태로 유기적으로 중계하고 포맷을 변환해 주는 전사 메시징 미들웨어 플랫폼**입니다.

우리 회사는 이벤트 드리븐 아키텍처(EDA)를 수용하여 **Apache Kafka와 RabbitMQ**를 핵심 백본으로 활용하고 있습니다.

---

#### 1. 핵심 데이터 흐름 가이드
신입 개발자 혹은 서비스 기획자는 아래 데이터 동기화 파이프라인 구조를 파악해 주십시오.

1.  **인사 발령 이벤트:** HR DB 업데이트 ➡️ EAI Kafka Topic (\`hr.employee.events\`) 발행 ➡️ ERP, 메신저 계정, VPN 권한 자동 갱신
2.  **정산 결제 확정:** PSMS 파트너 정산 확정 ➡️ EAI 중계 레이어 (포맷 검증 및 변환) ➡️ SAP ERP 재무 전표 자동 입력 (매달 25일 자동 가동)
3.  **전자 결재 기안:** 그룹웨어 기안 ➡️ EAI 사내 메신저 API 연동 ➡️ 관련 결재권자에게 실시간 알림 챗봇 전송

---

#### 2. 개발 및 연동 가이드라인
*   **메시지 스키마 관리:** 데이터 송수신 시 Avro 스키마 레지스트리를 준수해야 하며, 임의로 JSON 필드를 삭제하거나 명칭을 변경할 수 없습니다.
*   **테스트용 샌드박스:** 개발 환경에서는 실데이터 오염 방지를 위해 \`eai-stg.corp.internal:9092\` 브로커 엔드포인트를 사용해 주시기 바랍니다.`,
    category: 'system',
    tags: ['미들웨어', '데이터연동', 'Kafka', 'ERP', '배치'],
    createdAt: '2026-05-12T11:00:00Z',
    updatedAt: '2026-05-12T11:00:00Z',
    creator: '박민수',
    updater: '박민수',
    version: 1,
  },
  {
    id: 'term-mdm',
    name: 'MDM',
    fullName: 'Master Data Management',
    description: `### 기준 정보 마스터 데이터 관리 체계 (MDM)

**MDM(Master Data Management)**은 기업 비즈니스의 근간이 되는 **핵심 기준 데이터(고객 정보, 파트너사 코드, 상품 카탈로그, 부서 및 조직 코드 등)를 전사 단일 소스 오브 트루스(SSOT - Single Source of Truth)로 구축하여 일관되게 관리하는 데이터 거버넌스 플랫폼**입니다.

부서별 시스템(CRM, ERP, PSMS)에서 기준 코드가 제각각 생성되어 정산 및 집계 리포트가 깨지는 문제를 해결하기 위해 도입되었습니다.

---

#### 1. 전사 마스터 데이터 연계 표준 코드 체계

우리 회사에서 공통적으로 쓰는 3대 핵심 마스터 데이터의 명칭 설계 규칙입니다.

| 데이터 분류 | 식별자 구조 | 매핑 대상 시스템 | 관리 주체 부서 |
| :--- | :--- | :--- | :--- |
| **임직원 마스터** | \`EMP-XXXXXX\` (사번 6자리) | ERP, HR Portal, SSO Portal | 인사팀 (HR) |
| **협력사 마스터** | \`PTN-YYYY-NN\` (년도+일련번호) | PSMS, ERP, 전자결재 | 구매팀 및 법무팀 |
| **상품 카탈로그** | \`SKU-ZZZ-LL\` (대분류+소분류) | 판매 스토어, 재고망, ERP | 상품기획팀 |

---

#### 2. 데이터 정합성 유지 규칙
1.  **임의 코드 발급 금지:** 사내 신규 시스템 개발 시, 절대 로컬 DB에 독자적인 일련번호로 파트너사나 상품을 등록해선 안 되며 반드시 MDM Open API를 조회하여 매핑해야 합니다.
2.  **데이터 변경 결재 라인:** 파트너사의 사업자등록번호나 계좌 정보 변경 시, 승인 권한자가 서류 검토 후 MDM 포털에서 최종 갱신해야 전사 시스템에 1시간 내 동기화 적용됩니다.`,
    category: 'system',
    tags: ['데이터거버넌스', 'SSOT', '마스터코드', '정합성'],
    createdAt: '2026-03-22T14:00:00Z',
    updatedAt: '2026-06-18T16:30:00Z',
    creator: '최아름',
    updater: '이영희',
    version: 2,
  },
  {
    id: 'term-erp',
    name: 'ERP',
    fullName: 'Enterprise Resource Planning',
    description: `### 전사적 자원 관리 시스템 (SAP R/3 기반 사내 ERP)

회사의 **재무, 회계, 인사, 구매, 자산 데이터가 실시간으로 상호 연동되어 투명하게 흐르는 핵심 기업 인프라 시스템**입니다. 우리 회사는 고성능 비즈니스 트랜잭션 처리를 위해 **SAP S/4HANA 커스텀 ERP** 인스턴스를 구축하여 운영하고 있습니다.

---

#### 1. 주요 정기 연동 및 마감 업무 스케줄
임직원분들은 월말 비용 청구 및 구매 기안 시 다음 마감 타임라인을 엄수해 주시기 바랍니다.

*   **매주 목요일 18:00 (주간 마감):** 경비 정산, 출장 실비 상신 마감. 승인 완료 건에 한해 차주 금요일 개인 계좌로 일괄 지급됩니다.
*   **매월 마지막 영업일 18:00 ~ 익일 09:00 (월말 결산):** 전사 회계 결산 기간으로, 이 시간 동안에는 ERP 상에서 전표 입력, 원가 매핑, 예산 상신 등이 일체 제한됩니다.

---

#### 2. 개발용 자산 등록 및 관리 매핑 가이드
회사에서 지급받은 노트북(MacBook), 모니터 등은 고유의 **자산 번호(Asset Tag)**가 발급되어 ERP 자산 대장에 기록됩니다.
*   부서 이동이나 자산 반납 시, 반드시 IT 지원팀에 신고하여 ERP 상의 책임자(Custodian) 정보를 최신화해야 연말 전사 자산 실사에서 불일치 경고가 뜨지 않습니다.`,
    category: 'system',
    tags: ['재무', '회계', '비용정산', 'SAP', '자산실사'],
    createdAt: '2026-01-15T09:00:00Z',
    updatedAt: '2026-07-12T14:20:00Z',
    creator: '이영희',
    updater: '박민수',
    version: 3,
  },
  {
    id: 'term-psms',
    name: 'PSMS',
    fullName: 'Partner Service Management System',
    description: `### 협력 파트너사 종합 관리 시스템 (PSMS)

**PSMS(Partner Service Management System)**는 우리 회사와 계약 체결 관계에 있는 **외주 개발사, 디자인 에이전시, 인프라 벤더 등 다양한 협력 파트너사 정보, 계약 상태, 투입 인력 공수(M/M) 정산 및 SLA 이행 평가를 통합 추적하는 특화 플랫폼**입니다.

---

#### 1. 핵심 프로세스 및 공수(M/M) 정산 절차
파트너사 매니저 및 사내 프로젝트 관리자(PM)는 매달 20일~25일 사이 정산 처리를 위해 아래 단계를 따릅니다.

1.  **공수 입력 (매달 20일):** 협력사 실무 투입 인력별 실 근무 공수(Timesheet)를 PSMS에 기재.
2.  **공수 검증 및 확인 (매달 22일):** 사내 담당 PM이 기재된 공수와 Jira 스프린트 기여도를 검수하여 승인.
3.  **ERP 정산 전송 (매달 25일):** 승인 완료된 공수를 기반으로 정산 가액이 자동 계산되어 EAI를 통해 ERP 회계 전표로 자동 전송 처리.

---

#### 2. SLA(서비스 수준 합의서) 연동 유의사항
*   보안 준수 실패나 시스템 가동률 미달 등 협력 업체의 계약 의무 위반 사항이 발생할 경우, PSMS 평가 대장에 기록되며 정산 단계에서 계약 단가 대비 자동 차감 처리가 일어날 수 있습니다. 세부 항목은 계약서의 SLA 패널티 조항을 참조하십시오.`,
    category: 'system',
    tags: ['파트너사', '계약', '정산', '공수', 'SLA'],
    createdAt: '2026-03-10T10:00:00Z',
    updatedAt: '2026-07-10T14:22:00Z',
    creator: '박민수',
    updater: '박민수',
    version: 2,
  },
  {
    id: 'term-voc',
    name: 'VOC',
    fullName: 'Voice of Customer',
    description: `### 고객 소리 수집 및 긴급 서비스 에러 대응 표준 (VOC)

**VOC(Voice of Customer)**는 실 서비스 사용자들의 **불편 접수, 인입 에러 피드백, 기능 개선 희망안을 정량 수집하여 고도화 분석을 통해 비즈니스 및 소스코드 수준에 반영하는 고객 경험 중심 프로세스**입니다.

우리 회사는 CS 채널로 인입되는 다량의 목소리를 분석하여 Jira 버그 티켓 및 제품 백로그로 즉시 자율 매핑하는 이관 체계를 가동 중입니다.

---

#### 1. 긴급 장애 인입 및 등급 분류 기준
고객지원팀(CX) 및 모니터링 파트에서 수집된 에러성 VOC는 심각도에 따라 아래와 같은 정해진 SLA 기준으로 내부 엔지니어링 본부에 에이징됩니다.

| 등급 | 정의 및 현상 | 장애 해결 제한 시간 (SLA) | 후속 조치 요건 |
| :---: | :--- | :--- | :--- |
| **L1 (Blocker)** | 결제 실패, 접속 장애 등 전사 서비스 다운 | **즉시 전파 후 2시간 이내 해결** | 장애 포스트모템 및 재발방지책 전사 공유 |
| **L2 (Major)** | 특정 기능 오작동, 간헐적 API 실패 | **24시간 이내 핫픽스 배포** | 개발팀 내 스프린트 소급 처리 |
| **L3 (Minor)** | 단순 UI 깨짐, 문구 오타 등 우회 가능 항목 | **차기 정기 스프린트 반영** | Jira 백로그 등록 관리 |

---

#### 2. 사내 피드백 링크 및 메신저 채널
*   **실시간 모니터링 슬랙 채널:** \`#voc-alert-l1\` (장애 감지 시 봇 자동 노출)
*   **개선 건의 창구:** 사내 포털 상단 메인 \`[임직원 시선 - 서비스 개선 상신]\` 링크에서 임직원도 직접 발의 가능합니다.`,
    category: 'process',
    tags: ['고객불편', '장애대응', 'Jira', '핫픽스', 'SLA'],
    createdAt: '2026-02-15T10:00:00Z',
    updatedAt: '2026-02-15T10:00:00Z',
    creator: '최아름',
    updater: '최아름',
    version: 1,
  },
  {
    id: 'term-raci',
    name: 'RACI',
    fullName: 'Responsible, Accountable, Consulted, Informed',
    description: `### 다자간 협업 프로젝트 R&R 명확화를 위한 RACI 프레임워크

**RACI**는 다양한 팀이 참여하는 크로스 도메인(Cross-Domain) 비즈니스 및 복잡한 대형 시스템 아키텍처 개편 시, **업무 의사결정 지연 및 책임 회피 현상을 방지하고 고효율 합의를 도출하기 위해 구성원의 역할과 책임을 명확히 매핑하는 매트릭스 도구**입니다.

---

#### 1. RACI 역할 정의 매트릭스

RACI 차트를 그릴 때는 다음 4개의 명확한 기준으로 직무를 분담해야 합니다.

*   **R (Responsible - 실무 담당자):** 해당 업무를 직접 실행하고 완수할 책임이 있는 실무자. (한 태스크에 다수가 지정될 수 있음)
*   **A (Accountable - 최종 의사결정/승인자):** 업무 성공 여부를 최종 책임지고 승인하는 유일한 책임자. (**태스크당 단 1명만 임명 가능**)
*   **C (Consulted - 사전 자문/협의 대상):** 업무 실행 전 양방향 소통을 통해 유용한 정보, 기술적 검토 의견을 주는 도메인 전문가.
*   **I (Informed - 사후 통보/공유 대상):** 의사결정 및 완료 결과를 단방향으로 전달받아 업무에 반영하는 유관 부서 일원.

---

#### 2. 실제 사내 프로젝트 가동 예시 (예: 결제 시스템 연동 개편)
*   **실무 엔지니어:** R (기능 구현 및 테스트)
*   **플랫폼 본부장:** A (출시일정 및 규제 리스크 최종 승인)
*   **정보보안팀장:** C (암호화 알고리즘 및 취약점 검증 사전 자문)
*   **인사 및 마케팅팀:** I (출시 일정 사후 전파 및 사내 안내글 공유)`,
    category: 'process',
    tags: ['업무조율', 'R_and_R', '협업', '프로젝트관리'],
    createdAt: '2026-03-01T13:00:00Z',
    updatedAt: '2026-03-01T13:00:00Z',
    creator: '이영희',
    updater: '이영희',
    version: 1,
  },
  {
    id: 'term-sla',
    name: 'SLA',
    fullName: 'Service Level Agreement',
    description: `### 사내 IT 서비스 운영 및 파트너 계약 준수 표준 (SLA)

**SLA(Service Level Agreement - 서비스 수준 합의서)**는 IT 부서가 사내 임직원에게 제공하는 시스템 및 협력 아웃소싱 파트너사가 우리 회사에 제공해야 하는 **서비스의 정량적 기대 품질(가동률, 장애 복구 시간, 지원 만족도 등)을 명문화하고 미달 시 보상 규정 및 페널티를 명시한 서비스 품질 보증 표준 계약서**입니다.

---

#### 1. 핵심 성과 지표(KPI) 및 임계값 설정 표준

우리 회사 플랫폼 본부 및 파트너사가 반드시 상시 사수해야 하는 핵심 SLA 임계값 기준입니다.

| 평가 핵심 영역 | 최상 수준 (Target) | 최하 한계선 (Minimum) | 평가 미달 시 페널티 조치 기준 |
| :--- | :--- | :--- | :--- |
| **시스템 서비스 가동률** | **99.9%** (월 누적 장애 43분 미만) | 99.5% | 가동 미달 비율에 따라 매월 정산 지급액의 5%~15% 차감 청구 |
| **L1 장애 복구 시한** | **2시간 이내** 완결 | 4시간 | 초과 시간당 정해진 지연배상금(LD) 부과 |
| **정기 백업 및 이중화** | 일일 증분 백업, 복구 성공 테스트 완료 | 주기적 검증 누락 금지 | 보안 감사 지적 사항 등급 반영 및 입찰 제한 |

---

#### 2. 장애 모니터링 도구 안내
*   **실시간 메트릭 모니터링:** Datadog 및 Grafana 대시보드
*   **SLA 준수 현황 점검:** 매월 5일 클라우드 운영 파트 주관으로 지난달 가동 지표 평가를 집계하여 사내 포털에 투명하게 공시합니다.`,
    category: 'process',
    tags: ['품질보증', '장애복구', '가동율', '보상기준', 'KPI'],
    createdAt: '2026-02-18T11:00:00Z',
    updatedAt: '2026-06-25T15:10:00Z',
    creator: '박민수',
    updater: '박민수',
    version: 2,
  },
  {
    id: 'term-okr',
    name: 'OKR',
    fullName: 'Objectives and Key Results',
    description: `### 분기별 전사 얼라인먼트 및 도전을 위한 OKR 가이드

**OKR(Objectives and Key Results)**은 회사의 비전과 전략 방향을 바탕으로 **전사, 부서(팀), 개인의 도전적 목표를 하나로 정렬하여 분기 단위로 몰입하고 소통하며 자율적인 성장을 추적하는 혁신적 목표 관리 프레임워크**입니다.

단순 탑다운(Top-down) 방식의 성과 평가 도구인 KPI와 달리, 유연하고 야심 찬 목표 설정을 권장합니다.

---

#### 1. OKR 작성 작성 핵심 룰

OKR은 **가슴 뛰는 영감을 주는 정성적인 Objective**와, **이를 달성했음을 계량적으로 보여주는 측정 가능한 3~4개의 Key Results**로 조합됩니다.

*   **Objective (목표):** 정성적이고 도전적인 방향성. (예: *\"파트너사가 극찬하는 완벽하고 빠른 정산 만족도 달성\"*)
*   **Key Results (핵심 결과):** 구체적이고 측정 가능한 타겟값 설정. (예: *\"PSMS 정산 완료 처리 소요 시간 기존 5영업일에서 2영업일로 단축\"*, *\"협력사 정산 만족도 설문조사 점수 90점 이상 획득\"*)

---

#### 2. 연간 및 분기별 운영 라이프사이클
*   **매 분기 초 ~ 2주차:** 사내 성과 관리 플랫폼인 **Planz 시스템**을 통해 팀별 및 개인별 OKR을 수립 및 피어 리뷰 완료합니다.
*   **매월 마지막 주:** 부서장과 구성원 간의 자율 미팅(1on1)을 통해 진척 상황을 자율 스코어링(0.0 ~ 1.0)하고 가로막는 장애물이 있는지 적극적으로 체크 및 조율합니다.`,
    category: 'process',
    tags: ['도전목표', '성과평가', '얼라인먼트', 'Planz', '피드백'],
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-07-02T11:00:00Z',
    creator: '이영희',
    updater: '이영희',
    version: 2,
  },
  {
    id: 'term-grpc',
    name: 'gRPC',
    fullName: 'Google Remote Procedure Call',
    description: `### 마이크로서비스(MSA) 고성능 통신 표준 (gRPC)

**gRPC(Google Remote Procedure Call)**는 분산 아키텍처 환경에서 **서로 다른 마이크로서비스 간에 데이터를 초고속, 저지연으로 주고받기 위해 회사 표준 통신으로 도입한 오픈소스 고성능 원격 프로시저 호출 프레임워크**입니다.

기존 REST API(JSON over HTTP/1.1)의 높은 직렬화 비용 및 헤더 오버헤드를 타파하기 위해 **HTTP/2 상에서 Protocol Buffers v3 바이너리 직렬화**를 기본 채택하여 통신 효율을 극대화하였습니다.

---

#### 1. 사내 개발팀 준수 사항 및 워크플로우
gRPC 인터페이스로 통신을 설계하려는 백엔드 엔지니어는 다음 프로세스를 따라야 합니다.

1.  **Proto 파일 정의:** \`.proto\` 파일에 통신 데이터 모델(Message)과 원격 메서드(Service) 선언.
2.  **공용 스키마 레지스트리 커밋:** 사내 공용 깃허브 레포지토리 \`github.com/corp/proto-registry\`에 PR 상신 및 머지.
3.  **코드 자동 생성 및 라이브러리 배포:** CI 파이프라인이 구동되어 Java/Kotlin, Go, Node.js용 클라이언트/서버 stub 코드를 라이브러리 패키지 매니저에 자동 배포.

---

#### 2. 디버깅 및 게이트웨이 유의점
*   **디버깅 가이드:** 바이너리 특성상 cURL로 직접 조회가 어려우므로, 로컬 개발 환경 테스트 시 \`grpcurl\` 도구를 설치하거나 GUI 클라이언트인 **BloomRPC / Postman gRPC** 모드를 사용해 주십시오.
*   **외부 게이트웨이 연동:** 브라우저 및 외부 앱에서 직접 gRPC를 붙을 수는 없으므로, 고객 최접점에는 Envoy 프록시를 배치해 **gRPC-Web 및 REST API 트랜스코딩**을 지원하고 있습니다.`,
    category: 'infrastructure',
    tags: ['MSA', 'API_통신', '프로토콜버퍼', 'HTTP2', '백엔드'],
    createdAt: '2026-04-12T13:30:00Z',
    updatedAt: '2026-04-12T13:30:00Z',
    creator: '박민수',
    updater: '박민수',
    version: 1,
  },
  {
    id: 'term-iac',
    name: 'IaC',
    fullName: 'Infrastructure as Code',
    description: `### 테라폼(Terraform) 기반 인프라 코드화 및 배포 표준 가이드 (IaC)

**IaC(Infrastructure as Code - 코드 기반 인프라)**는 클라우드 컴퓨팅 자원(가상 서버, 네트워크 VPC, 데이터베이스, 로드 밸런서 등)을 마우스 클릭으로 수동 프로비저닝하지 않고, **독립적이고 재사용 가능한 구성 파일 정의서(Terraform HCL) 코드를 작성하여 빌드, 테스트, 배포하는 자동화된 인프라 구축 표준 체계**입니다.

---

#### 1. IaC 표준 도구 및 인프라 파이프라인
우리 회사 클라우드팀은 **HashiCorp Terraform**과 인프라 변경 리뷰 시스템을 가동하여 인프라를 형상 관리하고 있습니다.

*   **코드 작성 양식:** 전용 모듈 템플릿(AWS VPC, GCP Compute Engine 등)을 사내 Registry에서 참조하여 상속 설계.
*   **승인 절차 (IaC GitOps):**
    1.  인프라 변경이 필요할 경우 \`terraform-manifests\` 깃허브 저장소 브랜치 생성 후 코드 작성.
    2.  PR 생성 시 GitHub Actions가 자동 구동되어 \`terraform plan\`을 실행하고 변경 예상 결과를 주석으로 리포팅.
    3.  클라우드 보안 및 운영 아키텍트가 검증 승인(Approve) 시 배포 파이프라인이 작동되어 클라우드 환경에 실시간 인프라 반영.

---

#### 2. 중요 보안 및 상태 관리 규정
> 🔒 **보안 경고 (State File 관리):**
> 테라폼 상태 기록 파일(\`terraform.tfstate\`)에는 인프라의 마스터 비밀번호 및 액세스 키 등 민감 데이터가 평문으로 들어갑니다. 절대 로컬 맥북에 다운로드하거나 로컬 파일로 커밋해선 안 되며, 전량 사내 내부 인프라 전용 S3/GCS 백엔드 저장소(DynamoDB Lock 연동)에 보안 보관해야 합니다.`,
    category: 'infrastructure',
    tags: ['인프라', '클라우드', '테라폼', 'GitOps', '자동화'],
    createdAt: '2026-03-18T10:00:00Z',
    updatedAt: '2026-07-08T15:20:00Z',
    creator: '박민수',
    updater: '박민수',
    version: 2,
  },
  {
    id: 'term-msa',
    name: 'MSA',
    fullName: 'Microservices Architecture',
    description: `### 전사 서비스 마이크로서비스 아키텍처 분산 설계 지침 (MSA)

**MSA(Microservices Architecture - 마이크로서비스 아키텍처)**는 하나의 거대한 모놀리식(Monolithic) 애플리케이션으로 시스템을 빌드하던 과거 방식에서 벗어나, **독립적으로 배포 가능하고 상호 영향도가 최소화된 초경량 마이크로서비스 집합으로 비즈니스 애플리케이션을 빌드하고 운영하는 분산 아키텍처 체계**입니다.

시스템 확장성 확보와 개발 부서 간의 조직 배포 병목 현상을 타파하기 위해 회사 전반에 걸쳐 도입되었습니다.

---

#### 1. MSA 구현 사내 에코시스템 기술 스택

우리 회사의 마이크로서비스들은 아래의 표준 플랫폼 스택을 타고 분산 제어됩니다.

*   **API Gateway:** 외부 단일 진입점인 Envoy 기반 API Gateway 가동. 인증 및 속도제한(Rate Limiting), 동적 라우팅 중계.
*   **Service Discovery:** 쿠버네티스 CoreDNS 및 헤드리스 서비스 기반의 네임스페이스 서비스 주소 바인딩.
*   **분산 트랜잭션 보장:** 두 개 이상의 이기종 마이크로서비스 DB 간 정합성이 필요할 때는 무거운 2PC(Two-Phase Commit) 대신, 비동기 메시지 기반의 **Saga 패턴 (Choreography / Orchestration)**을 표준 가이드라인으로 채택합니다.

---

#### 2. 분산 서비스 추적 및 장애 전파 차단
각 서비스 요청에는 전사 유일 ID인 **Trace ID**가 헤더에 자동 주입되어 흐릅니다. 특정 구간 장애를 디버깅할 때는 분산 트레이싱 도구인 **Jaeger 및 Zipkin** 콘솔을 이용해 주십시오. 

하위 서비스 장애가 상위 서비스로 전파되는 대형 마비를 막기 위해, 호출 오류 임계치 초과 시 즉시 응답을 차단하고 Fallback을 날리는 **서킷 브레이커(Circuit Breaker)** 모듈 탑재가 모든 마이크로서비스 설계 시 필수 의무 사항입니다.`,
    category: 'infrastructure',
    tags: ['아키텍처', 'API게이트웨이', 'Saga패턴', 'Jaeger', '서킷브레이커'],
    createdAt: '2026-02-28T09:00:00Z',
    updatedAt: '2026-02-28T09:00:00Z',
    creator: '박민수',
    updater: '박민수',
    version: 1,
  },
  {
    id: 'term-cicd',
    name: 'CI/CD',
    fullName: 'Continuous Integration & Continuous Deployment',
    description: `### 개발 표준 CI/CD 배포 및 파이프라인 자동화 지침

**CI/CD(지속적 통합 및 배포)**는 개발자가 작업한 **소스코드를 안전하게 빌드, 테스트, 정적 분석을 거쳐 클라우드 쿠버네티스 클러스터 환경에 실시간 무중단으로 안전하게 배포하는 개발 자동화 표준 인프라**입니다.

우리 회사 개발본부는 코드 형상 관리 도구인 **GitHub Enterprise, 빌드 자동화 솔루션인 GitHub Actions, 선언형 배포 제어 솔루션인 ArgoCD**를 완벽하게 연동하여 원클릭 통합 빌드를 지원합니다.

---

#### 1. 환경별 배포 자동화 규칙 표준

| 배포 대상 환경 | 소스 트리 브랜치 | 트리거 조건 및 배포 방식 | 품질 게이트(Quality Gate) 요건 |
| :--- | :--- | :--- | :--- |
| **개발 환경 (DEV)** | \`main\` 브랜치 | PR이 수락되어 \`main\`에 머지 시 자동 가동 및 ArgoCD 배포 | SonarQube 정적 코드 보안 취약점 0건 통과 필수 |
| **스테이징 (STG)** | \`release-X.Y\` | 릴리즈 후보 버전 태그(\`vX.Y.Z-rc\`) 등록 시 자동 가동 및 스테이징 클러스터 안착 | 유닛 테스트 커버리지 80% 이상 합격 및 시나리오 검수 완료 |
| **운영 환경 (PRD)** | \`production\` | 정보보안 심사 문서 수리 및 결재권자 승인 후 ArgoCD 콘솔에서 **수동 동기화(Manual Sync)** 트리거 | 카나리(Canary) 또는 블루-그린(Blue-Green) 무중단 점진 배포 의무화 |

---

#### 2. 신입 사원용 긴급 배포 차단 롤백 가이드
배포 완료 직후 치명적인 오류나 성능 하락이 감지되면 주저하지 말고 ArgoCD 대시보드 내 해당 애플리케이션 화면에 진입하여 우측 상단의 \`[Rollback]\` 버튼을 클릭하십시오. 즉시 이전 배포 이력이 담긴 안정적인 컨테이너 이미지 상태로 3초 내 롤링 되돌리기가 수행됩니다.`,
    category: 'infrastructure',
    tags: ['개발', '배포', 'ArgoCD', 'GitHubActions', '정적분석', '롤백'],
    createdAt: '2026-04-18T15:30:00Z',
    updatedAt: '2026-07-01T09:12:00Z',
    creator: '박민수',
    updater: '김철수',
    version: 2,
  },
  {
    id: 'term-fday',
    name: 'F-Day',
    fullName: 'Family Day (주 4.5일 근무제)',
    description: `### 우리 회사 고유의 주 4.5일 조기 퇴근 제도 (Family Day)

**F-Day(패밀리데이)**는 임직원의 일과 삶의 균형(Work-Life Balance)을 극대화하고 자율적이고 밀도 높은 고효율 성과 문화를 정착하기 위해 운영 중인 **우리 회사 고유의 격주 주 4.5일제 복지 제도**입니다.

매 격주 금요일에는 오전 근무(4시간)만 마친 뒤 **오후 1시에 전사적으로 자율 퇴근**할 수 있습니다.

---

#### 1. F-Day 당일 근태 및 연차 차감 룰
*   **기본 작동 방식:** 격주로 지정된 금요일이 되면 자동으로 근태 정보가 반차(4시간) 처리된 상태로 기본 마킹됩니다. 어떠한 사내 연차 차감이나 급여 공제가 발생하지 않는 유급 복리후생입니다.
*   **캘린더 일정 확인:** 다음 F-Day 날짜는 사내 포털 메인 화면의 우측 미니 캘린더 위젯 혹은 인사팀 공유 구글 캘린더(\`corp-fday-schedule\`)를 참조해 주십시오.

---

#### 2. F-Day 협업 에티켓 및 긴급 상황 대응 룰
*   **외부 거래처 공지:** F-Day 당일에는 전사 메인 업무가 오후 1시에 완전 중단되므로, 유관 파트너사나 고객사에 사전 메일 서명 템플릿(\"*저희 회사는 매 격주 금요일 F-Day 복지를 시행하여 오후 1시 이후 메일 회신이 불가합니다*\")을 활용해 사전 공지해 두는 것을 강력 권장합니다.
*   **긴급 인프라 장애 핫라인:** 클라우드 서버 무중단 가동을 위해 교대로 편성된 긴급 인프라 당직 근무 엔지니어들은 슬랙 메신저 및 \`#emergency-ops\` 채널을 핫라인으로 개방해 둔 채로 재택 비상 대기합니다.`,
    category: 'culture',
    tags: ['복지제도', '조직문화', '조기퇴근', '근태관리', '에티켓'],
    createdAt: '2026-03-05T09:00:00Z',
    updatedAt: '2026-07-13T10:00:00Z',
    creator: '이영희',
    updater: '이영희',
    version: 2,
  },
  {
    id: 'term-1on1',
    name: '1on1',
    fullName: 'One-on-One Meeting (개별 정기 미팅)',
    description: `### 구성원과 리더 간의 정기 성장 공유 대화 체계 (1on1)

**1on1 미팅**은 상사가 부하 직원에게 탑다운 업무 지시나 실적 질책을 일방적으로 쏟아붓는 주간 업무 보고 성격의 회의가 아니라, **격주 또는 매달 직속 팀장과 구성원이 1대1로 마주 앉아 실무자의 솔직한 생각, 최근 업무 애로사항, 장기적인 커리어 로드맵 및 개인적 성장에 집중하여 양방향으로 교류하는 수평적 소통 제도**입니다.

---

#### 1. 1on1 미팅 진행 표준 프로세스 가이드

*   **주기 및 시간:** 격주 1회, 회당 최소 30분 ~ 1시간 권장.
*   **미팅 준비 요령 (리더와 구성원 간의 약속):**
    *   **질문 리스트 작성:** 실무자는 미팅 전 전용 소프트웨어(Planz)의 1on1 일지 기능에 최근 커리어 성장 체감 여부나 부서 협업 과정에서 가로막힌 장애물(Blocker)을 사전 키워드로 기록해 둡니다.
    *   **조율 및 밀어주기:** 팀장은 이야기를 비판 없이 정청(Active Listening)하며 실무자가 주도적으로 해결책을 도출할 수 있도록 지원군 역할을 해야 합니다.

---

#### 2. 주의사항 및 금기 수칙
1.  **일정 지연 및 번복 지양:** 1on1은 팀원과의 약속 중 가장 높은 우선순위입니다. 더 중요한 고객사 미팅 등이 없는 한, 리더는 임의로 일정을 뒤로 미루거나 취소해선 안 됩니다.
2.  **비공개 원칙 (Psychological Safety):** 1on1에서 나눈 지극히 개인적인 고민이나 조직 내 불평 사항 등은 절대 평가 점수에 부정적으로 왜곡 반영되거나 외부에 임의 유출될 수 없도록 보안이 보장됩니다.`,
    category: 'culture',
    tags: ['소통', '성장', '멘토링', '조직문화', '심리적안정감'],
    createdAt: '2026-02-10T11:00:00Z',
    updatedAt: '2026-02-10T11:00:00Z',
    creator: '이영희',
    updater: '이영희',
    version: 1,
  },
  {
    id: 'term-rr',
    name: 'R&R',
    fullName: 'Roles & Responsibilities',
    description: `### 전사 직무 및 협업 주체별 R&R 가이드라인

**R&R(Roles & Responsibilities - 역할과 책임)**은 조직 내 개별 구성원, 직급, 부서 및 연관 파트너사 간의 **업무 범위(Scope)와 최종 책임 소재를 명확히 선언하고 조율함으로써, 중복 작업으로 인한 리소스 낭비나 회색 지대(Grey Area) 방치로 초래되는 프로젝트 공백 리스크를 해결하는 협업 원칙 표준**입니다.

---

#### 1. 부서 간 회색 지대(Grey Area) 조율 표준 가이드
신규 융합 프로젝트 가동이나 인프라 이관 작업 시 누구의 업무인지 모호한 회색 영역이 발견되면 아래 절차를 밟아 유기적으로 정리합니다.

1.  **간이 슬랙 논의:** 유관 팀장 간 슬랙 채널에서 즉시 미니 얼라인 대화 개설.
2.  **RACI 차트 작성:** 협업이 3개 부서 이상 걸쳐져 복잡도가 높다면 RACI 매트릭스 양식을 작성하여 역할 명시.
3.  **조직위원회 중재:** 부서 간 첨예한 리소스 부족 등으로 갈등 조율이 난항을 겪는 경우, 최종적으로 전략본부 및 경영기획팀 주관의 정기 R&R 조율 위원회를 통해 객관적 중재안을 확정 수리합니다.

---

#### 2. R&R 최신화 및 성과 리뷰 연계
*   우리 회사 임직원은 매 분기 초 작성하는 OKR 성과 작성 단계에서, 본인의 주요 업무 범위가 기재된 직무 기술서(Job Description)를 확인하고 팀장과 얼라인한 최신 R&R 상태를 반영하여 목표를 수립해야 합니다.`,
    category: 'culture',
    tags: ['역할과책임', '갈등조율', '조직구조', '협업', '업무범위'],
    createdAt: '2026-01-20T10:00:00Z',
    updatedAt: '2026-07-05T14:30:00Z',
    creator: '이영희',
    updater: '최아름',
    version: 2,
  },
];

export const INITIAL_HISTORY: TermHistory[] = [
  {
    id: 'hist-sso-1',
    termId: 'term-sso',
    version: 1,
    name: 'SSO',
    fullName: 'Single Sign-On',
    description: `### 사내 전사 통합 인증 플랫폼 (SSO) 개요

**SSO(Single Sign-On)**는 임직원이 **단 한 번의 로그인만으로 모든 인프라에 접근할 수 있게 해주는 통합 허브**입니다.`,
    category: 'system',
    tags: ['인증', '보안'],
    updatedAt: '2026-04-10T09:00:00Z',
    updater: '박민수',
    editReason: '최초 작성 - 기본 개요 및 연동 포털 목록 등록',
  },
  {
    id: 'hist-sso-2',
    termId: 'term-sso',
    version: 2,
    name: 'SSO',
    fullName: 'Single Sign-On',
    description: `### 사내 전사 통합 인증 플랫폼 (SSO) 가이드

**SSO(Single Sign-On)**는 임직원이 **단 한 번의 ID/PW 로그인만으로 사내의 모든 인프라 및 소통 플랫폼에 안전하게 자동 로그인할 수 있도록 지원하는 통합 ID 관리 허브**입니다. 우리 회사는 **Okta 및 SAML 2.0 / OAuth 2.0 프로토콜**을 기반으로 커스텀 빌드된 가상 사설 게이트웨이를 사용 중입니다.

---

#### 1. 연동 완료된 주요 시스템 목록
임직원은 계정 활성화 완료 시 아래 시스템에 별도의 비밀번호 입력 없이 즉시 연결됩니다.
*   **협업 도구:** Slack, Google Workspace, Jira, Confluence, Notion Enterprise
*   **ERP/인사망:** 사내 통합 ERP, 전자결재 시스템, 근태 관리 포털
*   **개발망:** GitHub Enterprise, ArgoCD Console, AWS SSO, GCP IAM

---

#### 2. 다중 인증(MFA) 및 보안 규정
외부 원격근무망(VPN)이나 모바일 환경에서 접속하는 경우 보안 강화를 위해 필수적으로 **MFA(Multi-Factor Authentication)**를 통과해야 합니다.

| 디바이스 및 구분 | 사용 프로그램 | 인증 방식 및 절차 |
| :--- | :--- | :--- |
| **모바일 / 원격 접속** | Okta Verify | 푸시 알림 확인 수락 또는 일회성 OTP(6자리) 입력 |
| **맥북 / 사내 PC** | Touch ID | 지문 생체인식 패스워드 대체 솔루션 연동 |

> ⚠️ **중요 경고:** 연속 5회 패스워드 오류 시 사내 계정이 자동 잠금 처리되며, 이 경우 사내 메신저 \`#it-support\` 채널 혹은 정보보안팀 내선번호(119)를 통해 본인 확인 후 잠금을 해제해야 합니다.`,
    category: 'system',
    tags: ['인증', '보안', 'Okta', 'SAML', 'OTP'],
    updatedAt: '2026-07-14T10:15:00Z',
    updater: '박민수',
    editReason: '원격 근무 활성화 대비 Okta Verify MFA 다중 보안 2차 인증 및 잠금 해제 가이드라인 상세 추가',
  },
  {
    id: 'hist-eai-1',
    termId: 'term-eai',
    version: 1,
    name: 'EAI',
    fullName: 'Enterprise Application Integration',
    description: `### 전사 애플리케이션 및 이기종 데이터 연동 표준 (EAI)

**EAI(Enterprise Application Integration)**는 전사에 흩어진 **ERP, 인사 DB, 계약 관리 포털, 결제 정산 게이트웨이 등의 시스템 간 데이터를 실시간 및 비동기 배치 형태로 유기적으로 중계하고 포맷을 변환해 주는 전사 메시징 미들웨어 플랫폼**입니다.

우리 회사는 이벤트 드리븐 아키텍처(EDA)를 수용하여 **Apache Kafka와 RabbitMQ**를 핵심 백본으로 활용하고 있습니다.

---

#### 1. 핵심 데이터 흐름 가이드
신입 개발자 혹은 서비스 기획자는 아래 데이터 동기화 파이프라인 구조를 파악해 주십시오.

1.  **인사 발령 이벤트:** HR DB 업데이트 ➡️ EAI Kafka Topic (\`hr.employee.events\`) 발행 ➡️ ERP, 메신저 계정, VPN 권한 자동 갱신
2.  **정산 결제 확정:** PSMS 파트너 정산 확정 ➡️ EAI 중계 레이어 (포맷 검증 및 변환) ➡️ SAP ERP 재무 전표 자동 입력 (매달 25일 자동 가동)
3.  **전자 결재 기안:** 그룹웨어 기안 ➡️ EAI 사내 메신저 API 연동 ➡️ 관련 결재권자에게 실시간 알림 챗봇 전송

---

#### 2. 개발 및 연동 가이드라인
*   **메시지 스키마 관리:** 데이터 송수신 시 Avro 스키마 레지스트리를 준수해야 하며, 임의로 JSON 필드를 삭제하거나 명칭을 변경할 수 없습니다.
*   **테스트용 샌드박스:** 개발 환경에서는 실데이터 오염 방지를 위해 \`eai-stg.corp.internal:9092\` 브로커 엔드포인트를 사용해 주시기 바랍니다.`,
    category: 'system',
    tags: ['미들웨어', '데이터연동', 'Kafka', 'ERP', '배치'],
    updatedAt: '2026-05-12T11:00:00Z',
    updater: '박민수',
    editReason: 'EAI 연동 가이드 아키텍처 최초 수립 문서 등록',
  },
  {
    id: 'hist-mdm-1',
    termId: 'term-mdm',
    version: 1,
    name: 'MDM',
    fullName: 'Master Data Management',
    description: `### 기준 정보 마스터 데이터 관리 (MDM)

**MDM**은 기업 비즈니스의 기준 데이터를 한곳에서 모아 일관되게 관리하는 체계입니다.`,
    category: 'system',
    tags: ['기준데이터', '데이터정합성'],
    updatedAt: '2026-03-22T14:00:00Z',
    updater: '최아름',
    editReason: '최초 임시 등록',
  },
  {
    id: 'hist-mdm-2',
    termId: 'term-mdm',
    version: 2,
    name: 'MDM',
    fullName: 'Master Data Management',
    description: `### 기준 정보 마스터 데이터 관리 체계 (MDM)

**MDM(Master Data Management)**은 기업 비즈니스의 근간이 되는 **핵심 기준 데이터(고객 정보, 파트너사 코드, 상품 카탈로그, 부서 및 조직 코드 등)를 전사 단일 소스 오브 트루스(SSOT - Single Source of Truth)로 구축하여 일관되게 관리하는 데이터 거버넌스 플랫폼**입니다.

부서별 시스템(CRM, ERP, PSMS)에서 기준 코드가 제각각 생성되어 정산 및 집계 리포트가 깨지는 문제를 해결하기 위해 도입되었습니다.

---

#### 1. 전사 마스터 데이터 연계 표준 코드 체계

우리 회사에서 공통적으로 쓰는 3대 핵심 마스터 데이터의 명칭 설계 규칙입니다.

| 데이터 분류 | 식별자 구조 | 매핑 대상 시스템 | 관리 주체 부서 |
| :--- | :--- | :--- | :--- |
| **임직원 마스터** | \`EMP-XXXXXX\` (사번 6자리) | ERP, HR Portal, SSO Portal | 인사팀 (HR) |
| **협력사 마스터** | \`PTN-YYYY-NN\` (년도+일련번호) | PSMS, ERP, 전자결재 | 구매팀 및 법무팀 |
| **상품 카탈로그** | \`SKU-ZZZ-LL\` (대분류+소분류) | 판매 스토어, 재고망, ERP | 상품기획팀 |

---

#### 2. 데이터 정합성 유지 규칙
1.  **임의 코드 발급 금지:** 사내 신규 시스템 개발 시, 절대 로컬 DB에 독자적인 일련번호로 파트너사나 상품을 등록해선 안 되며 반드시 MDM Open API를 조회하여 매핑해야 합니다.
2.  **데이터 변경 결재 라인:** 파트너사의 사업자등록번호나 계좌 정보 변경 시, 승인 권한자가 서류 검토 후 MDM 포털에서 최종 갱신해야 전사 시스템에 1시간 내 동기화 적용됩니다.`,
    category: 'system',
    tags: ['데이터거버넌스', 'SSOT', '마스터코드', '정합성'],
    updatedAt: '2026-06-18T16:30:00Z',
    updater: '이영희',
    editReason: '전사 3대 마스터 식별 체계 상세 매핑 규칙 및 데이터 정합성 조율 규정 추가',
  },
  {
    id: 'hist-erp-1',
    termId: 'term-erp',
    version: 1,
    name: 'ERP',
    fullName: 'Enterprise Resource Planning',
    description: '회사의 재무, 회계, 인사 데이터가 하나로 통합되어 흐르는 중추 시스템입니다.',
    category: 'system',
    tags: ['재무', '회계'],
    updatedAt: '2026-01-15T09:00:00Z',
    updater: '이영희',
    editReason: '기초 용어 등록',
  },
  {
    id: 'hist-erp-2',
    termId: 'term-erp',
    version: 2,
    name: 'ERP',
    fullName: 'Enterprise Resource Planning',
    description: '### 전사적 자원 관리 시스템 (사내 구축형 ERP)\n\n회사의 재무, 회계, 인사 데이터가 하나로 통합되어 흐르는 중추 시스템입니다. 우리 회사는 SAP 기반의 커스텀 ERP를 사용하고 있습니다.',
    category: 'system',
    tags: ['재무', '회계', 'SAP'],
    updatedAt: '2026-03-05T11:00:00Z',
    updater: '박민수',
    editReason: 'SAP 아키텍처 정보 추가',
  },
  {
    id: 'hist-erp-3',
    termId: 'term-erp',
    version: 3,
    name: 'ERP',
    fullName: 'Enterprise Resource Planning',
    description: `### 전사적 자원 관리 시스템 (SAP R/3 기반 사내 ERP)

회사의 **재무, 회계, 인사, 구매, 자산 데이터가 실시간으로 상호 연동되어 투명하게 흐르는 핵심 기업 인프라 시스템**입니다. 우리 회사는 고성능 비즈니스 트랜잭션 처리를 위해 **SAP S/4HANA 커스텀 ERP** 인스턴스를 구축하여 운영하고 있습니다.

---

#### 1. 주요 정기 연동 및 마감 업무 스케줄
임직원분들은 월말 비용 청구 및 구매 기안 시 다음 마감 타임라인을 엄수해 주시기 바랍니다.

*   **매주 목요일 18:00 (주간 마감):** 경비 정산, 출장 실비 상신 마감. 승인 완료 건에 한해 차주 금요일 개인 계좌로 일괄 지급됩니다.
*   **매월 마지막 영업일 18:00 ~ 익일 09:00 (월말 결산):** 전사 회계 결산 기간으로, 이 시간 동안에는 ERP 상에서 전표 입력, 원가 매핑, 예산 상신 등이 일체 제한됩니다.

---

#### 2. 개발용 자산 등록 및 관리 매핑 가이드
회사에서 지급받은 노트북(MacBook), 모니터 등은 고유의 **자산 번호(Asset Tag)**가 발급되어 ERP 자산 대장에 기록됩니다.
*   부서 이동이나 자산 반납 시, 반드시 IT 지원팀에 신고하여 ERP 상의 책임자(Custodian) 정보를 최신화해야 연말 전사 자산 실사에서 불일치 경고가 뜨지 않습니다.`,
    category: 'system',
    tags: ['재무', '회계', '비용정산', 'SAP', '자산실사'],
    updatedAt: '2026-07-12T14:20:00Z',
    updater: '박민수',
    editReason: 'S/4HANA 클라우드 마이그레이션 아키텍처 정보 및 자산 Tag 추적 관리 규칙 갱신',
  },
  {
    id: 'hist-psms-1',
    termId: 'term-psms',
    version: 1,
    name: 'PSMS',
    fullName: 'Partner Service Management System',
    description: '### PSMS 개요\n\n**PSMS**는 우리 회사의 **협력 파트너사 정보를 관리**하는 사내 시스템입니다.',
    category: 'system',
    tags: ['파트너', '계약'],
    updatedAt: '2026-03-10T10:00:00Z',
    updater: '박민수',
    editReason: '최초 작성 - 기본 개요 등록',
  },
  {
    id: 'hist-psms-2',
    termId: 'term-psms',
    version: 2,
    name: 'PSMS',
    fullName: 'Partner Service Management System',
    description: `### 협력 파트너사 종합 관리 시스템 (PSMS)

**PSMS(Partner Service Management System)**는 우리 회사와 계약 체결 관계에 있는 **외주 개발사, 디자인 에이전시, 인프라 벤더 등 다양한 협력 파트너사 정보, 계약 상태, 투입 인력 공수(M/M) 정산 및 SLA 이행 평가를 통합 추적하는 특화 플랫폼**입니다.

---

#### 1. 핵심 프로세스 및 공수(M/M) 정산 절차
파트너사 매니저 및 사내 프로젝트 관리자(PM)는 매달 20일~25일 사이 정산 처리를 위해 아래 단계를 따릅니다.

1.  **공수 입력 (매달 20일):** 협력사 실무 투입 인력별 실 근무 공수(Timesheet)를 PSMS에 기재.
2.  **공수 검증 및 확인 (매달 22일):** 사내 담당 PM이 기재된 공수와 Jira 스프린트 기여도를 검수하여 승인.
3.  **ERP 정산 전송 (매달 25일):** 승인 완료된 공수를 기반으로 정산 가액이 자동 계산되어 EAI를 통해 ERP 회계 전표로 자동 전송 처리.

---

#### 2. SLA(서비스 수준 합의서) 연동 유의사항
*   보안 준수 실패나 시스템 가동률 미달 등 협력 업체의 계약 의무 위반 사항이 발생할 경우, PSMS 평가 대장에 기록되며 정산 단계에서 계약 단가 대비 자동 차감 처리가 일어날 수 있습니다. 세부 항목은 계약서의 SLA 패널티 조항을 참조하십시오.`,
    category: 'system',
    tags: ['파트너사', '계약', '정산', '공수', 'SLA'],
    updatedAt: '2026-07-10T14:22:00Z',
    updater: '박민수',
    editReason: '외주 인력 공수(Timesheet) 승인 정산 타임라인 및 월말 이관 절차 명기',
  },
  {
    id: 'hist-voc-1',
    termId: 'term-voc',
    version: 1,
    name: 'VOC',
    fullName: 'Voice of Customer',
    description: `### 고객 소리 수집 및 긴급 서비스 에러 대응 표준 (VOC)

**VOC(Voice of Customer)**는 실 서비스 사용자들의 **불편 접수, 인입 에러 피드백, 기능 개선 희망안을 정량 수집하여 고도화 분석을 통해 비즈니스 및 소스코드 수준에 반영하는 고객 경험 중심 프로세스**입니다.

우리 회사는 CS 채널로 인입되는 다량의 목소리를 분석하여 Jira 버그 티켓 및 제품 백로그로 즉시 자율 매핑하는 이관 체계를 가동 중입니다.

---

#### 1. 긴급 장애 인입 및 등급 분류 기준
고객지원팀(CX) 및 모니터링 파트에서 수집된 에러성 VOC는 심각도에 따라 아래와 같은 정해진 SLA 기준으로 내부 엔지니어링 본부에 에이징됩니다.

| 등급 | 정의 및 현상 | 장애 해결 제한 시간 (SLA) | 후속 조치 요건 |
| :---: | :--- | :--- | :--- |
| **L1 (Blocker)** | 결제 실패, 접속 장애 등 전사 서비스 다운 | **즉시 전파 후 2시간 이내 해결** | 장애 포스트모템 및 재발방지책 전사 공유 |
| **L2 (Major)** | 특정 기능 오작동, 간헐적 API 실패 | **24시간 이내 핫픽스 배포** | 개발팀 내 스프린트 소급 처리 |
| **L3 (Minor)** | 단순 UI 깨짐, 문구 오타 등 우회 가능 항목 | **차기 정기 스프린트 반영** | Jira 백로그 등록 관리 |

---

#### 2. 사내 피드백 링크 및 메신저 채널
*   **실시간 모니터링 슬랙 채널:** \`#voc-alert-l1\` (장애 감지 시 봇 자동 노출)
*   **개선 건의 창구:** 사내 포털 상단 메인 \`[임직원 시선 - 서비스 개선 상신]\` 링크에서 임직원도 직접 발의 가능합니다.`,
    category: 'process',
    tags: ['고객불편', '장애대응', 'Jira', '핫픽스', 'SLA'],
    updatedAt: '2026-02-15T10:00:00Z',
    updater: '최아름',
    editReason: '최초 수립 - 장애 등급별 SLA 대응 제한 시간 가이드 추가',
  },
  {
    id: 'hist-raci-1',
    termId: 'term-raci',
    version: 1,
    name: 'RACI',
    fullName: 'Responsible, Accountable, Consulted, Informed',
    description: `### 다자간 협업 프로젝트 R&R 명확화를 위한 RACI 프레임워크

**RACI**는 다양한 팀이 참여하는 크로스 도메인(Cross-Domain) 비즈니스 및 복잡한 대형 시스템 아키텍처 개편 시, **업무 의사결정 지연 및 책임 회피 현상을 방지하고 고효율 합의를 도출하기 위해 구성원의 역할과 책임을 명확히 매핑하는 매트릭스 도구**입니다.

---

#### 1. RACI 역할 정의 매트릭스

RACI 차트를 그릴 때는 다음 4개의 명확한 기준으로 직무를 분담해야 합니다.

*   **R (Responsible - 실무 담당자):** 해당 업무를 직접 실행하고 완수할 책임이 있는 실무자. (한 태스크에 다수가 지정될 수 있음)
*   **A (Accountable - 최종 의사결정/승인자):** 업무 성공 여부를 최종 책임지고 승인하는 유일한 책임자. (**태스크당 단 1명만 임명 가능**)
*   **C (Consulted - 사전 자문/협의 대상):** 업무 실행 전 양방향 소통을 통해 유용한 정보, 기술적 검토 의견을 주는 도메인 전문가.
*   **I (Informed - 사후 통보/공유 대상):** 의사결정 및 완료 결과를 단방향으로 전달받아 업무에 반영하는 유관 부서 일원.

---

#### 2. 실제 사내 프로젝트 가동 예시 (예: 결제 시스템 연동 개편)
*   **실무 엔지니어:** R (기능 구현 및 테스트)
*   **플랫폼 본부장:** A (출시일정 및 규제 리스크 최종 승인)
*   **정보보안팀장:** C (암호화 알고리즘 및 취약점 검증 사전 자문)
*   **인사 및 마케팅팀:** I (출시 일정 사후 전파 및 사내 안내글 공유)`,
    category: 'process',
    tags: ['업무조율', 'R_and_R', '협업', '프로젝트관리'],
    updatedAt: '2026-03-01T13:00:00Z',
    updater: '이영희',
    editReason: 'RACI 4개 영역 매트릭스 매핑 설계 표준 최초 등록',
  },
  {
    id: 'hist-sla-1',
    termId: 'term-sla',
    version: 1,
    name: 'SLA',
    fullName: 'Service Level Agreement',
    description: '사내 가동율 합의서 표준문서입니다.',
    category: 'process',
    tags: ['합의서'],
    updatedAt: '2026-02-18T11:00:00Z',
    updater: '박민수',
    editReason: '최초 등록',
  },
  {
    id: 'hist-sla-2',
    termId: 'term-sla',
    version: 2,
    name: 'SLA',
    fullName: 'Service Level Agreement',
    description: `### 사내 IT 서비스 운영 및 파트너 계약 준수 표준 (SLA)

**SLA(Service Level Agreement - 서비스 수준 합의서)**는 IT 부서가 사내 임직원에게 제공하는 시스템 및 협력 아웃소싱 파트너사가 우리 회사에 제공해야 하는 **서비스의 정량적 기대 품질(가동률, 장애 복구 시간, 지원 만족도 등)을 명문화하고 미달 시 보상 규정 및 페널티를 명시한 서비스 품질 보증 표준 계약서**입니다.

---

#### 1. 핵심 성과 지표(KPI) 및 임계값 설정 표준

우리 회사 플랫폼 본부 및 파트너사가 반드시 상시 사수해야 하는 핵심 SLA 임계값 기준입니다.

| 평가 핵심 영역 | 최상 수준 (Target) | 최하 한계선 (Minimum) | 평가 미달 시 페널티 조치 기준 |
| :--- | :--- | :--- | :--- |
| **시스템 서비스 가동률** | **99.9%** (월 누적 장애 43분 미만) | 99.5% | 가동 미달 비율에 따라 매월 정산 지급액의 5%~15% 차감 청구 |
| **L1 장애 복구 시한** | **2시간 이내** 완결 | 4시간 | 초과 시간당 정해진 지연배상금(LD) 부과 |
| **정기 백업 및 이중화** | 일일 증분 백업, 복구 성공 테스트 완료 | 주기적 검증 누락 금지 | 보안 감사 지적 사항 등급 반영 및 입찰 제한 |

---

#### 2. 장애 모니터링 도구 안내
*   **실시간 메트릭 모니터링:** Datadog 및 Grafana 대시보드
*   **SLA 준수 현황 점검:** 매월 5일 클라우드 운영 파트 주관으로 지난달 가동 지표 평가를 집계하여 사내 포털에 투명하게 공시합니다.`,
    category: 'process',
    tags: ['품질보증', '장애복구', '가동율', '보상기준', 'KPI'],
    updatedAt: '2026-06-25T15:10:00Z',
    updater: '박민수',
    editReason: '시스템 가동률 페널티 세액 기준안 및 월별 모니터링 위원회 공시 조항 추가',
  },
  {
    id: 'hist-okr-1',
    termId: 'term-okr',
    version: 1,
    name: 'OKR',
    fullName: 'Objectives and Key Results',
    description: '팀별 목표 설정 방식입니다.',
    category: 'process',
    tags: ['목표'],
    updatedAt: '2026-01-10T10:00:00Z',
    updater: '이영희',
    editReason: '인사 평가 개편 대비 최초 등록',
  },
  {
    id: 'hist-okr-2',
    termId: 'term-okr',
    version: 2,
    name: 'OKR',
    fullName: 'Objectives and Key Results',
    description: `### 분기별 전사 얼라인먼트 및 도전을 위한 OKR 가이드

**OKR(Objectives and Key Results)**은 회사의 비전과 전략 방향을 바탕으로 **전사, 부서(팀), 개인의 도전적 목표를 하나로 정렬하여 분기 단위로 몰입하고 소통하며 자율적인 성장을 추적하는 혁신적 목표 관리 프레임워크**입니다.

단순 탑다운(Top-down) 방식의 성과 평가 도구인 KPI와 달리, 유연하고 야심 찬 목표 설정을 권장합니다.

---

#### 1. OKR 작성 작성 핵심 룰

OKR은 **가슴 뛰는 영감을 주는 정성적인 Objective**와, **이를 달성했음을 계량적으로 보여주는 측정 가능한 3~4개의 Key Results**로 조합됩니다.

*   **Objective (목표):** 정성적이고 도전적인 방향성. (예: *\"파트너사가 극찬하는 완벽하고 빠른 정산 만족도 달성\"*)
*   **Key Results (핵심 결과):** 구체적이고 측정 가능한 타겟값 설정. (예: *\"PSMS 정산 완료 처리 소요 시간 기존 5영업일에서 2영업일로 단축\"*, *\"협력사 정산 만족도 설문조사 점수 90점 이상 획득\"*)

---

#### 2. 연간 및 분기별 운영 라이프사이클
*   **매 분기 초 ~ 2주차:** 사내 성과 관리 플랫폼인 **Planz 시스템**을 통해 팀별 및 개인별 OKR을 수립 및 피어 리뷰 완료합니다.
*   **매월 마지막 주:** 부서장과 구성원 간의 자율 미팅(1on1)을 통해 진척 상황을 자율 스코어링(0.0 ~ 1.0)하고 가로막는 장애물이 있는지 적극적으로 체크 및 조율합니다.`,
    category: 'process',
    tags: ['도전목표', '성과평가', '얼라인먼트', 'Planz', '피드백'],
    updatedAt: '2026-07-02T11:00:00Z',
    updater: '이영희',
    editReason: 'Planz 성과 연동 주기 추가 및 Objective/Key Result 구체화 가이드 보충',
  },
  {
    id: 'hist-grpc-1',
    termId: 'term-grpc',
    version: 1,
    name: 'gRPC',
    fullName: 'Google Remote Procedure Call',
    description: `### 마이크로서비스(MSA) 고성능 통신 표준 (gRPC)

**gRPC(Google Remote Procedure Call)**는 분산 아키텍처 환경에서 **서로 다른 마이크로서비스 간에 데이터를 초고속, 저지연으로 주고받기 위해 회사 표준 통신으로 도입한 오픈소스 고성능 원격 프로시저 호출 프레임워크**입니다.

기존 REST API(JSON over HTTP/1.1)의 높은 직렬화 비용 및 헤더 오버헤드를 타파하기 위해 **HTTP/2 상에서 Protocol Buffers v3 바이너리 직렬화**를 기본 채택하여 통신 효율을 극대화하였습니다.

---

#### 1. 사내 개발팀 준수 사항 및 워크플로우
gRPC 인터페이스로 통신을 설계하려는 백엔드 엔지니어는 다음 프로세스를 따라야 합니다.

1.  **Proto 파일 정의:** \`.proto\` 파일에 통신 데이터 모델(Message)과 원격 메서드(Service) 선언.
2.  **공용 스키마 레지스트리 커밋:** 사내 공용 깃허브 레포지토리 \`github.com/corp/proto-registry\`에 PR 상신 및 머지.
3.  **코드 자동 생성 및 라이브러리 배포:** CI 파이프라인이 구동되어 Java/Kotlin, Go, Node.js용 클라이언트/서버 stub 코드를 라이브러리 패키지 매니저에 자동 배포.

---

#### 2. 디버깅 및 게이트웨이 유의점
*   **디버깅 가이드:** 바이너리 특성상 cURL로 직접 조회가 어려우므로, 로컬 개발 환경 테스트 시 \`grpcurl\` 도구를 설치하거나 GUI 클라이언트인 **BloomRPC / Postman gRPC** 모드를 사용해 주십시오.
*   **외부 게이트웨이 연동:** 브라우저 및 외부 앱에서 직접 gRPC를 붙을 수는 없으므로, 고객 최접점에는 Envoy 프록시를 배치해 **gRPC-Web 및 REST API 트랜스코딩**을 지원하고 있습니다.`,
    category: 'infrastructure',
    tags: ['MSA', 'API_통신', '프로토콜버퍼', 'HTTP2', '백엔드'],
    updatedAt: '2026-04-12T13:30:00Z',
    updater: '박민수',
    editReason: '마이크로서비스 고성능 데이터 스키마 레지스트리 통합 가이드라인 최초 수립',
  },
  {
    id: 'hist-iac-1',
    termId: 'term-iac',
    version: 1,
    name: 'IaC',
    fullName: 'Infrastructure as Code',
    description: '### 테라폼 기반 인프라 코드 관리 개요',
    category: 'infrastructure',
    tags: ['테라폼', '자동화'],
    updatedAt: '2026-03-18T10:00:00Z',
    updater: '박민수',
    editReason: '최초 개요 등록',
  },
  {
    id: 'hist-iac-2',
    termId: 'term-iac',
    version: 2,
    name: 'IaC',
    fullName: 'Infrastructure as Code',
    description: `### 테라폼(Terraform) 기반 인프라 코드화 및 배포 표준 가이드 (IaC)

**IaC(Infrastructure as Code - 코드 기반 인프라)**는 클라우드 컴퓨팅 자원(가상 서버, 네트워크 VPC, 데이터베이스, 로드 밸런서 등)을 마우스 클릭으로 수동 프로비저닝하지 않고, **독립적이고 재사용 가능한 구성 파일 정의서(Terraform HCL) 코드를 작성하여 빌드, 테스트, 배포하는 자동화된 인프라 구축 표준 체계**입니다.

---

#### 1. IaC 표준 도구 및 인프라 파이프라인
우리 회사 클라우드팀은 **HashiCorp Terraform**과 인프라 변경 리뷰 시스템을 가동하여 인프라를 형상 관리하고 있습니다.

*   **코드 작성 양식:** 전용 모듈 템플릿(AWS VPC, GCP Compute Engine 등)을 사내 Registry에서 참조하여 상속 설계.
*   **승인 절차 (IaC GitOps):**
    1.  인프라 변경이 필요할 경우 \`terraform-manifests\` 깃허브 저장소 브랜치 생성 후 코드 작성.
    2.  PR 생성 시 GitHub Actions가 자동 구동되어 \`terraform plan\`을 실행하고 변경 예상 결과를 주석으로 리포팅.
    3.  클라우드 보안 및 운영 아키텍트가 검증 승인(Approve) 시 배포 파이프라인이 작동되어 클라우드 환경에 실시간 인프라 반영.

---

#### 2. 중요 보안 및 상태 관리 규정
> 🔒 **보안 경고 (State File 관리):**
> 테라폼 상태 기록 파일(\`terraform.tfstate\`)에는 인프라의 마스터 비밀번호 및 액세스 키 등 민감 데이터가 평문으로 들어갑니다. 절대 로컬 맥북에 다운로드하거나 로컬 파일로 커밋해선 안 되며, 전량 사내 내부 인프라 전용 S3/GCS 백엔드 저장소(DynamoDB Lock 연동)에 보안 보관해야 합니다.`,
    category: 'infrastructure',
    tags: ['인프라', '클라우드', '테라폼', 'GitOps', '자동화'],
    updatedAt: '2026-07-08T15:20:00Z',
    updater: '박민수',
    editReason: '테라폼 원격 백엔드 S3/GCS 상태 자물쇠(Locking) 보안 권한 적용 및 HCL 모듈 모범 사례 명기',
  },
  {
    id: 'hist-msa-1',
    termId: 'term-msa',
    version: 1,
    name: 'MSA',
    fullName: 'Microservices Architecture',
    description: `### 전사 서비스 마이크로서비스 아키텍처 분산 설계 지침 (MSA)

**MSA(Microservices Architecture - 마이크로서비스 아키텍처)**는 하나의 거대한 모놀리식(Monolithic) 애플리케이션으로 시스템을 빌드하던 과거 방식에서 벗어나, **독립적으로 배포 가능하고 상호 영향도가 최소화된 초경량 마이크로서비스 집합으로 비즈니스 애플리케이션을 빌드하고 운영하는 분산 아키텍처 체계**입니다.

시스템 확장성 확보와 개발 부서 간의 조직 배포 병목 현상을 타파하기 위해 회사 전반에 걸쳐 도입되었습니다.

---

#### 1. MSA 구현 사내 에코시스템 기술 스택

우리 회사의 마이크로서비스들은 아래의 표준 플랫폼 스택을 타고 분산 제어됩니다.

*   **API Gateway:** 외부 단일 진입점인 Envoy 기반 API Gateway 가동. 인증 및 속도제한(Rate Limiting), 동적 라우팅 중계.
*   **Service Discovery:** 쿠버네티스 CoreDNS 및 헤드리스 서비스 기반의 네임스페이스 서비스 주소 바인딩.
*   **분산 트랜잭션 보장:** 두 개 이상의 이기종 마이크로서비스 DB 간 정합성이 필요할 때는 무거운 2PC(Two-Phase Commit) 대신, 비동기 메시지 기반의 **Saga 패턴 (Choreography / Orchestration)**을 표준 가이드라인으로 채택합니다.

---

#### 2. 분산 서비스 추적 및 장애 전파 차단
각 서비스 요청에는 전사 유일 ID인 **Trace ID**가 헤더에 자동 주입되어 흐릅니다. 특정 구간 장애를 디버깅할 때는 분산 트레이싱 도구인 **Jaeger 및 Zipkin** 콘솔을 이용해 주십시오. 

하위 서비스 장애가 상위 서비스로 전파되는 대형 마비를 막기 위해, 호출 오류 임계치 초과 시 즉시 응답을 차단하고 Fallback을 날리는 **서킷 브레이커(Circuit Breaker)** 모듈 탑재가 모든 마이크로서비스 설계 시 필수 의무 사항입니다.`,
    category: 'infrastructure',
    tags: ['아키텍처', 'API게이트웨이', 'Saga패턴', 'Jaeger', '서킷브레이커'],
    updatedAt: '2026-02-28T09:00:00Z',
    updater: '박민수',
    editReason: 'MSA 1차 기술 표준 (API Gateway, Saga 패턴, Jaeger 분산 트레이싱 서킷 브레이커) 제정 수립',
  },
  {
    id: 'hist-cicd-1',
    termId: 'term-cicd',
    version: 1,
    name: 'CI/CD',
    fullName: 'Continuous Integration & Continuous Deployment',
    description: '지속적 통합 및 배포입니다.',
    category: 'infrastructure',
    tags: ['개발', '배포'],
    updatedAt: '2026-04-18T15:30:00Z',
    updater: '박민수',
    editReason: '최초 생성',
  },
  {
    id: 'hist-cicd-2',
    termId: 'term-cicd',
    version: 2,
    name: 'CI/CD',
    fullName: 'Continuous Integration & Continuous Deployment',
    description: `### 개발 표준 CI/CD 배포 및 파이프라인 자동화 지침

**CI/CD(지속적 통합 및 배포)**는 개발자가 작업한 **소스코드를 안전하게 빌드, 테스트, 정적 분석을 거쳐 클라우드 쿠버네티스 클러스터 환경에 실시간 무중단으로 안전하게 배포하는 개발 자동화 표준 인프라**입니다.

우리 회사 개발본부는 코드 형상 관리 도구인 **GitHub Enterprise, 빌드 자동화 솔루션인 GitHub Actions, 선언형 배포 제어 솔루션인 ArgoCD**를 완벽하게 연동하여 원클릭 통합 빌드를 지원합니다.

---

#### 1. 환경별 배포 자동화 규칙 표준

| 배포 대상 환경 | 소스 트리 브랜치 | 트리거 조건 및 배포 방식 | 품질 게이트(Quality Gate) 요건 |
| :--- | :--- | :--- | :--- |
| **개발 환경 (DEV)** | \`main\` 브랜치 | PR이 수락되어 \`main\`에 머지 시 자동 가동 및 ArgoCD 배포 | SonarQube 정적 코드 보안 취약점 0건 통과 필수 |
| **스테이징 (STG)** | \`release-X.Y\` | 릴리즈 후보 버전 태그(\`vX.Y.Z-rc\`) 등록 시 자동 가동 및 스테이징 클러스터 안착 | 유닛 테스트 커버리지 80% 이상 합격 및 시나리오 검수 완료 |
| **운영 환경 (PRD)** | \`production\` | 정보보안 심사 문서 수리 및 결재권자 승인 후 ArgoCD 콘솔에서 **수동 동기화(Manual Sync)** 트리거 | 카나리(Canary) 또는 블루-그린(Blue-Green) 무중단 점진 배포 의무화 |

---

#### 2. 신입 사원용 긴급 배포 차단 롤백 가이드
배포 완료 직후 치명적인 오류나 성능 하락이 감지되면 주저하지 말고 ArgoCD 대시보드 내 해당 애플리케이션 화면에 진입하여 우측 상단의 \`[Rollback]\` 버튼을 클릭하십시오. 즉시 이전 배포 이력이 담긴 안정적인 컨테이너 이미지 상태로 3초 내 롤링 되돌리기가 수행됩니다.`,
    category: 'infrastructure',
    tags: ['개발', '배포', 'ArgoCD', 'GitHubActions', '정적분석', '롤백'],
    updatedAt: '2026-07-01T09:12:00Z',
    updater: '김철수',
    editReason: '쿠버네티스 환경의 무중단 배포 전략(카나리, 블루그린) 명문화 및 비상 원클릭 복구 롤백 단추 사용법 보충',
  },
  {
    id: 'hist-fday-1',
    termId: 'term-fday',
    version: 1,
    name: 'F-Day',
    fullName: 'Family Day (주 4.5일 근무제)',
    description: '### 패밀리데이 안내\n\n격주 주 4.5일 조기 퇴근 제도입니다.',
    category: 'culture',
    tags: ['복지'],
    updatedAt: '2026-03-05T09:00:00Z',
    updater: '이영희',
    editReason: '복지 신설 최초 등록',
  },
  {
    id: 'hist-fday-2',
    termId: 'term-fday',
    version: 2,
    name: 'F-Day',
    fullName: 'Family Day (주 4.5일 근무제)',
    description: `### 우리 회사 고유의 주 4.5일 조기 퇴근 제도 (Family Day)

**F-Day(패밀리데이)**는 임직원의 일과 삶의 균형(Work-Life Balance)을 극대화하고 자율적이고 밀도 높은 고효율 성과 문화를 정착하기 위해 운영 중인 **우리 회사 고유의 격주 주 4.5일제 복지 제도**입니다.

매 격주 금요일에는 오전 근무(4시간)만 마친 뒤 **오후 1시에 전사적으로 자율 퇴근**할 수 있습니다.

---

#### 1. F-Day 당일 근태 및 연차 차감 룰
*   **기본 작동 방식:** 격주로 지정된 금요일이 되면 자동으로 근태 정보가 반차(4시간) 처리된 상태로 기본 마킹됩니다. 어떠한 사내 연차 차감이나 급여 공제가 발생하지 않는 유급 복리후생입니다.
*   **캘린더 일정 확인:** 다음 F-Day 날짜는 사내 포털 메인 화면의 우측 미니 캘린더 위젯 혹은 인사팀 공유 구글 캘린더(\`corp-fday-schedule\`)를 참조해 주십시오.

---

#### 2. F-Day 협업 에티켓 및 긴급 상황 대응 룰
*   **외부 거래처 공지:** F-Day 당일에는 전사 메인 업무가 오후 1시에 완전 중단되므로, 유관 파트너사나 고객사에 사전 메일 서명 템플릿(\"*저희 회사는 매 격주 금요일 F-Day 복지를 시행하여 오후 1시 이후 메일 회신이 불가합니다*\")을 활용해 사전 공지해 두는 것을 강력 권장합니다.
*   **긴급 인프라 장애 핫라인:** 클라우드 서버 무중단 가동을 위해 교대로 편성된 긴급 인프라 당직 근무 엔지니어들은 슬랙 메신저 및 \`#emergency-ops\` 채널을 핫라인으로 개방해 둔 채로 재택 비상 대기합니다.`,
    category: 'culture',
    tags: ['복지제도', '조직문화', '조기퇴근', '근태관리', '에티켓'],
    updatedAt: '2026-07-13T10:00:00Z',
    updater: '이영희',
    editReason: 'F-Day 당일 서명 카드 에티켓 규칙 및 재택 비상 대기 당직자 연락 채널 업데이트',
  },
  {
    id: 'hist-1on1-1',
    termId: 'term-1on1',
    version: 1,
    name: '1on1',
    fullName: 'One-on-One Meeting (개별 정기 미팅)',
    description: `### 구성원과 리더 간의 정기 성장 공유 대화 체계 (1on1)

**1on1 미팅**은 상사가 부하 직원에게 탑다운 업무 지시나 실적 질책을 일방적으로 쏟아붓는 주간 업무 보고 성격의 회의가 아니라, **격주 또는 매달 직속 팀장과 구성원이 1대1로 마주 앉아 실무자의 솔직한 생각, 최근 업무 애로사항, 장기적인 커리어 로드맵 및 개인적 성장에 집중하여 양방향으로 교류하는 수평적 소통 제도**입니다.

---

#### 1. 1on1 미팅 진행 표준 프로세스 가이드

*   **주기 및 시간:** 격주 1회, 회당 최소 30분 ~ 1시간 권장.
*   **미팅 준비 요령 (리더와 구성원 간의 약속):**
    *   **질문 리스트 작성:** 실무자는 미팅 전 전용 소프트웨어(Planz)의 1on1 일지 기능에 최근 커리어 성장 체감 여부나 부서 협업 과정에서 가로막힌 장애물(Blocker)을 사전 키워드로 기록해 둡니다.
    *   **조율 및 밀어주기:** 팀장은 이야기를 비판 없이 정청(Active Listening)하며 실무자가 주도적으로 해결책을 도출할 수 있도록 지원군 역할을 해야 합니다.

---

#### 2. 주의사항 및 금기 수칙
1.  **일정 지연 및 번복 지양:** 1on1은 팀원과의 약속 중 가장 높은 우선순위입니다. 더 중요한 고객사 미팅 등이 없는 한, 리더는 임의로 일정을 뒤로 미루거나 취소해선 안 됩니다.
2.  **비공개 원칙 (Psychological Safety):** 1on1에서 나눈 지극히 개인적인 고민이나 조직 내 불평 사항 등은 절대 평가 점수에 부정적으로 왜곡 반영되거나 외부에 임의 유출될 수 없도록 보안이 보장됩니다.`,
    category: 'culture',
    tags: ['소통', '성장', '멘토링', '조직문화', '심리적안정감'],
    updatedAt: '2026-02-10T11:00:00Z',
    updater: '이영희',
    editReason: '1on1 양방향 수평 소통 가이드 및 비공개 심리 안정 원칙 제정',
  },
  {
    id: 'hist-rr-1',
    termId: 'term-rr',
    version: 1,
    name: 'R&R',
    fullName: 'Roles & Responsibilities',
    description: '구성원 간의 업무 역할 및 책임 범위를 설정하는 가이드라인입니다.',
    category: 'culture',
    tags: ['역할과책임'],
    updatedAt: '2026-01-20T10:00:00Z',
    updater: '이영희',
    editReason: '최초 가이드 등록',
  },
  {
    id: 'hist-rr-2',
    termId: 'term-rr',
    version: 2,
    name: 'R&R',
    fullName: 'Roles & Responsibilities',
    description: `### 전사 직무 및 협업 주체별 R&R 가이드라인

**R&R(Roles & Responsibilities - 역할과 책임)**은 조직 내 개별 구성원, 직급, 부서 및 연관 파트너사 간의 **업무 범위(Scope)와 최종 책임 소재를 명확히 선언하고 조율함으로써, 중복 작업으로 인한 리소스 낭비나 회색 지대(Grey Area) 방치로 초래되는 프로젝트 공백 리스크를 해결하는 협업 원칙 표준**입니다.

---

#### 1. 부서 간 회색 지대(Grey Area) 조율 표준 가이드
신규 융합 프로젝트 가동이나 인프라 이관 작업 시 누구의 업무인지 모호한 회색 영역이 발견되면 아래 절차를 밟아 유기적으로 정리합니다.

1.  **간이 슬랙 논의:** 유관 팀장 간 슬랙 채널에서 즉시 미니 얼라인 대화 개설.
2.  **RACI 차트 작성:** 협업이 3개 부서 이상 걸쳐져 복잡도가 높다면 RACI 매트릭스 양식을 작성하여 역할 명시.
3.  **조직위원회 중재:** 부서 간 첨예한 리소스 부족 등으로 갈등 조율이 난항을 겪는 경우, 최종적으로 전략본부 및 경영기획팀 주관의 정기 R&R 조율 위원회를 통해 객관적 중재안을 확정 수리합니다.

---

#### 2. R&R 최신화 및 성과 리뷰 연계
*   우리 회사 임직원은 매 분기 초 작성하는 OKR 성과 작성 단계에서, 본인의 주요 업무 범위가 기재된 직무 기술서(Job Description)를 확인하고 팀장와 얼라인한 최신 R&R 상태를 반영하여 목표를 수립해야 합니다.`,
    category: 'culture',
    tags: ['역할과책임', '갈등조율', '조직구조', '협업', '업무범위'],
    updatedAt: '2026-07-05T14:30:00Z',
    updater: '최아름',
    editReason: '회색 지대(Grey Area) 발생 시의 정밀 3단계 중재 프로세스 보강 추가',
  },
];

export const INITIAL_ADMIN_LOGS: AdminLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-07-11T10:00:00Z',
    actor: '이영희 (인사팀 과장)',
    action: '카테고리 수정',
    details: '문화 카테고리 설명을 상세화하여 최신 사내 복지 제도를 분류할 수 있도록 함.',
  },
  {
    id: 'log-2',
    timestamp: '2026-07-12T16:45:00Z',
    actor: '박민수 (클라우드팀 선임)',
    action: '이전 버전 복구 (Rollback)',
    details: '용어 [SAP]의 세부 접속 호스트 포트 오타 수정분을 잘못 수정한 비인가 사용자의 변경 이력을 버전 1로 복구함.',
  },
  {
    id: 'log-3',
    timestamp: '2026-07-14T09:30:00Z',
    actor: '박민수 (클라우드팀 선임)',
    action: '용어 데이터 정밀화',
    details: 'gRPC 및 IaC, SSO 시스템 정보에 대한 엔터프라이즈 사내 보급 가이드 최신화 작업.',
  },
];
