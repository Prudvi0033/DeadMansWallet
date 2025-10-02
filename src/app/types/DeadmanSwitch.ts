export interface UserProfile {
  email: string
  walletAddress: string
  name?: string
  profileImage?: string
  createdAt: string
  lastHeartbeat: string
}

export interface HeartbeatConfig {
  intervalDays: number
  enabled: boolean
}

export interface DeadManSwitchData {
  userProfile: UserProfile
  heartbeatConfig: HeartbeatConfig
}
