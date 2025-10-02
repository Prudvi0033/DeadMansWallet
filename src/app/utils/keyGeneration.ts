import * as bip39 from 'bip39'
import { HDNodeWallet } from 'ethers'

export const generateKeypairFromPrivateKey = (privateKey : string) => {
    const cleanedPrivateKey = privateKey.startsWith("0x") ? privateKey.slice(2) : privateKey

    const entropy = Buffer.from(cleanedPrivateKey, 'hex').slice(0, 16)
    return bip39.entropyToMnemonic(entropy)
}

export const deriveWalletFromSeedPhrase = (seedPhrase : string) : HDNodeWallet => {
    return HDNodeWallet.fromPhrase(seedPhrase)
}


export const validateSeedPhrase = (seedPhrase: string): boolean => {
  return bip39.validateMnemonic(seedPhrase)
}