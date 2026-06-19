export type RiskType = 'mislead' | 'claim' | 'refund';
export type EmotionType = 'negative' | 'neutral' | 'positive';
export type RiskStatus = 'unverified' | 'confirmed' | 'exaggerated' | 'handled';
export type MonitorType = 'product' | 'branch' | 'agent';
export type ScriptRole = 'service' | 'agent' | 'official';

export interface MonitorTarget {
  id: string;
  name: string;
  type: MonitorType;
  extra?: string;
}

export interface PlatformInfo {
  name: string;
  count: number;
}

export interface RiskCard {
  id: string;
  title: string;
  riskType: RiskType;
  riskTypeLabel: string;
  emotion: EmotionType;
  emotionLabel: string;
  platforms: PlatformInfo[];
  policyStage: string;
  originalContent: string;
  publishTime: string;
  monitorTargetId: string;
  monitorTargetName: string;
  status: RiskStatus;
  statusLabel: string;
  relatedCount: number;
  isMerged?: boolean;
  eventId?: string;
}

export interface EventPackage {
  id: string;
  title: string;
  riskType: RiskType;
  riskTypeLabel: string;
  status: RiskStatus;
  statusLabel: string;
  riskIds: string[];
  riskCount: number;
  conclusion: string;
  customerStatus: string;
  responsibleDept: string;
  expectedReplyTime: string;
  createdAt: string;
  updatedAt: string;
}

export interface ScriptItem {
  id: string;
  status: RiskStatus;
  statusLabel: string;
  role: ScriptRole;
  roleLabel: string;
  riskType: RiskType | 'all';
  riskTypeLabel: string;
  title: string;
  keyPoints: string[];
  fullScript: string;
  notes: string;
}
