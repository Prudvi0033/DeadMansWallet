export interface Web3AuthFlowState {
  isLoading: boolean
  isAuthenticated: boolean
  seedPhrase: string | null
  publicKey: string | null
  privateKey: string | null
  address: string | null
  error: string | null
}

export interface Web3AuthUserInfo {
  email?: string
  name?: string
  profileImage?: string
  aggregateVerifier?: string
  verifier?: string
  verifierId?: string
  typeOfLogin?: string
}

export interface LoginResult {
  seedPhrase: string
  publicKey: string
  privateKey: string
  address: string
  userInfo: Web3AuthUserInfo
}