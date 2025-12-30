export interface UserData {
  uid: string;
  username: string;
  balance: number;
  referralCode: string;
  referredBy?: string;
  totalReferrals: number;
  lastSyncedAt?: number;
  videoAdsWatched: number;
  lastVideoResetAt: number;
  isActive: boolean;
}

export enum TabType {
  HOME = 'HOME',
  TASK = 'TASK',
  WALLET = 'WALLET',
  PROFILE = 'PROFILE'
}

export interface ContributionRate {
  minUsers: number;
  maxUsers: number;
  rate: number;
}