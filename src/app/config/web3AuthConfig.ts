import { WEB3AUTH_NETWORK } from '@web3auth/modal'
import { Web3AuthContextConfig } from '@web3auth/modal/react'
import { EthereumPrivateKeyProvider } from '@web3auth/ethereum-provider'
import { chainConfig } from './ChainConfig'

const privateKeyProvider = new EthereumPrivateKeyProvider({
  config: { chainConfig }
})

await privateKeyProvider.setupProvider(chainConfig)

export const web3AuthConfig: Web3AuthContextConfig = {
  web3AuthOptions: {
    clientId: process.env.NEXT_PUBLIC_WEB3_AUTH_CLIENT_ID || "",
    web3AuthNetwork: WEB3AUTH_NETWORK.SAPPHIRE_DEVNET,
    chainConfig,
    privateKeyProvider,
    ssr: true,
    uiConfig: {
      appName: "DeadManWallet",
      loginMethodsOrder: ["google"],
      defaultLanguage: "en",
      modalZIndex: "2147483647",
      theme: {
        primary: "#4285F4",
      },
    },
  },
}