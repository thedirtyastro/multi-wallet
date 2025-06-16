// This file extends the global Window interface to include wallet-specific providers.
import { Keplr } from '@keplr-wallet/types';
import { PhantomProvider } from '@solana/wallet-adapter-base';

// Use a more specific EIP-1193 provider type if you have one, e.g. from 'ethers' or a dedicated package
type Eip1193Provider = any; 

declare global {
  interface Window {
    keplr?: Keplr;
    solana?: PhantomProvider;
    aptos?: any; // Replace 'any' with a specific type from the Aptos SDK if available
    petra?: any;
    rabby?: any;
    okxwallet?: any;
    // This is the standard EIP-1193 provider object.
    // It can be from MetaMask, Rabby, OKX, or any other EVM wallet.
    ethereum?: Eip1193Provider & {
        isOkxWallet?: boolean;
        isRabby?: boolean;
    };
  }
}

// This empty export statement turns the file into a module.
export {};