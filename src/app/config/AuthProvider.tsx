import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { IWeb3AuthState, WEB3AUTH_NETWORK } from '@web3auth/modal'
import { Web3AuthProvider, type Web3AuthContextConfig } from '@web3auth/modal/react'
import React from 'react'
import { WagmiProvider } from '@web3auth/modal/react/wagmi'

const queryClient = new QueryClient()
const web3AuthConfig : Web3AuthContextConfig = {
    web3AuthOptions : {
        clientId: process.env.WEB3_AUTH_CLIENT_ID || "",
        web3AuthNetwork: WEB3AUTH_NETWORK.SAPPHIRE_DEVNET,
        ssr: true
    }
}
export const AuthProvider = ({children, web3authInitialState } : {children : React.ReactNode, web3authInitialState : IWeb3AuthState | undefined}) => {
  return (
    <Web3AuthProvider config={web3AuthConfig} initialState={web3authInitialState} >
        <QueryClientProvider client={queryClient}>
            <WagmiProvider>
                {children}
            </WagmiProvider>
        </QueryClientProvider>
    </Web3AuthProvider>
  )
}

