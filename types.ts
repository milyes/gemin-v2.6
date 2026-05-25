
export type Language = 'EN' | 'FR' | 'AR';

export interface TranslationSchema {
  dir: 'ltr' | 'rtl';
  title: string;
  subtitle: string;
  verifiedStatus: string;
  pubDate: string;
  online: string;
  mainHeading: string;
  mainDesc: string;
  specsTitle: string;
  modIdentity: string;
  leadArchitect: string;
  orcidId: string;
  certStatus: string;
  integrityCheck: string;
  cicdPipeline: string;
  auditReadiness: string;
  readyInspection: string;
  complianceQuote: string;
  flowTitle: string;
  sourceCode: string;
  certification: string;
  integrityCalc: string;
  artifacts: string;
  pubNotice: string;
  pubDesc: string;
  orcidVerified: string;
  auditTitle: string;
  download: string;
  upload: string;
  copy: string;
  copied: string;
  filterAll: string;
  filterVerified: string;
  filterPending: string;
  filterFailed: string;
  colArtifact: string;
  colRole: string;
  colFormat: string;
  colStatus: string;
  noArtifacts: string;
  itemsShown: string;
  verifyDelay: string;
  securityScore: string;
  chatTitle: string;
  chatPlaceholder: string;
  confirmTitle: string;
  confirmDesc: string;
  confirmBtn: string;
  cancelBtn: string;
  officialDoc: string;
  footerQuote: string;
  welcomeMsg: string;
  thinking: string;
  auditor: string;
  passed: string;
  active: string;
  langName: string;
  systemControls: string;
  exportData: string;
  importData: string;
  copySession: string;
  securityProtocols: string;
  shieldConfig: string;
  workflowSpec: string;
  systemStatus: string;
  nominal: string;
}

export interface AuditArtifact {
  name: string;
  role: string;
  format: 'JSON' | 'TEXT' | 'LOG';
  status: 'VERIFIED' | 'PENDING' | 'FAILED';
  hash?: string;
}

export interface VerificationLog {
  timestamp: string;
  event: string;
  checksum: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export type Model = 'GEMINI' | 'IA22_LOGIC';
