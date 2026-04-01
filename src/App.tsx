import './App.css'
import MonoLaunchpad from './form'
import { useMemo } from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { UnsafeBurnerWalletAdapter } from '@solana/wallet-adapter-wallets';
import {
    WalletModalProvider,
    WalletDisconnectButton,
    WalletMultiButton
} from '@solana/wallet-adapter-react-ui';
import { clusterApiUrl } from '@solana/web3.js';

// Default styles that can be overridden by your app
import '@solana/wallet-adapter-react-ui/styles.css';


function App() {
   const network = WalletAdapterNetwork.Devnet;
   const endpoint = useMemo(() => clusterApiUrl(network), [network]);
   const wallets = useMemo(() => [new UnsafeBurnerWalletAdapter()], []);

  return (
    <div className='relative min-h-screen bg-black'>
      <ConnectionProvider endpoint={endpoint}>
        <WalletProvider wallets={wallets} autoConnect>
          <WalletModalProvider>
            <div className='top-4 left-0 right-0 px-6 flex items-center justify-between absolute'>
              <WalletMultiButton />
              <WalletDisconnectButton />
            </div>
            <MonoLaunchpad />
          </WalletModalProvider>
        </WalletProvider>
      </ConnectionProvider>
      <span className="text-[16px] text-zinc-600 absolute bottom-4 left-4">Built by
        <a href='https://www.linkedin.com/in/rishi-balla/' className='underline'> Rishi Balla</a>
      </span>
    </div>
  )
}

export default App
