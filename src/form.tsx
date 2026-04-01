//creeateMint function is a helper
import {getMinimumBalanceForRentExemptMint, MINT_SIZE, createInitializeMint2Instruction, getMintLen, ExtensionType, TYPE_SIZE, LENGTH_SIZE, createInitializeMetadataPointerInstruction, createInitializeMintInstruction, createInitializeInstruction, TOKEN_2022_PROGRAM_ID, getAssociatedTokenAddressSync, createAssociatedTokenAccountInstruction, createMintToInstruction } from '@solana/spl-token';
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { Keypair, SystemProgram, Transaction } from '@solana/web3.js';
import React, { useState } from 'react';


const MonoLaunchpad = () => {
    const wallet= useWallet()
    const {connection}= useConnection();
   
  const [formData, setFormData] = useState({
    name: '',
    ticker: '',
    imageUrl: '',
    supply: ''
  });




async function handlesubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    
   
    if (!wallet || !wallet.publicKey) {
      alert('Please connect your wallet before executing deployment.');
      return;
    }

    console.log("data is ", formData);
    
    
    
    const keypair = Keypair.generate();
    const mintLen = getMintLen([ExtensionType.MetadataPointer]);
    const metadataLen = TYPE_SIZE + LENGTH_SIZE + formData.name.length + formData.ticker.length + formData.imageUrl.length + 160;
        
        const totalLen = mintLen + metadataLen;
        const lamports = await connection.getMinimumBalanceForRentExemption(totalLen);

    const metaData= {
      mint: keypair.publicKey.toBase58(),
      name: formData.name,
      symbol: formData.ticker,
      uri: formData.imageUrl,
      
    }

    

    const transaction = new Transaction().add(
     
        
       
        SystemProgram.createAccount({
            fromPubkey: wallet.publicKey,
            newAccountPubkey: keypair.publicKey,
            space: totalLen, 
            lamports,
            programId: TOKEN_2022_PROGRAM_ID,
        }),
       
       
        // createInitializeMint2Instruction(keypair.publicKey, decimals, wallet.publicKey, wallet.publicKey, TOKEN_PROGRAM_ID),

        createInitializeMetadataPointerInstruction(keypair.publicKey, wallet.publicKey,keypair.publicKey, TOKEN_2022_PROGRAM_ID),
        createInitializeMintInstruction(keypair.publicKey,9, wallet.publicKey, null, TOKEN_2022_PROGRAM_ID),
        createInitializeInstruction({
                programId: TOKEN_2022_PROGRAM_ID,
                mint: keypair.publicKey,
                metadata: keypair.publicKey,
                name: metaData.name,
                symbol: metaData.symbol,
                uri: metaData.uri,
                mintAuthority: wallet.publicKey,
                updateAuthority: wallet.publicKey,
              })

              
            );

    


        transaction.feePayer= wallet.publicKey
        transaction.recentBlockhash= (await connection.getLatestBlockhash()).blockhash;
        transaction.partialSign(keypair);
        try {
          const res= await wallet.sendTransaction(transaction,connection)
        console.log(res);

        }
        catch(err: any) {
          console.error("Error logs:", err.logs); // Look for "Instruction failed" here
        alert(`Error: ${err.message}`);
        }
        


}

    
  

  const inputStyle = "w-full bg-black border border-white/20 rounded-none p-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-white transition-all font-mono text-sm";
  const labelStyle = "block text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-2";

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6 font-mono">
      <div className="max-w-sm w-full border border-white p-8">
        
        <header className="mb-10 border-b border-white/10 pb-6">
          <h1 className="text-2xl font-bold tracking-tighter italic">Token Launchpad</h1>
          <p className="text-[10px] text-zinc-500 mt-1 uppercase tracking-widest leading-4">
            Create your token <br/> 
          </p>
        </header>

        <form  className="space-y-6" onSubmit={handlesubmit}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelStyle}>Token Name</label>
              <input 
                
                type="text" 
                placeholder="SOLANA"
                className={inputStyle}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            <div>
              <label className={labelStyle}>Ticker</label>
              <input 
                type="text" 
                placeholder="$SOL"
                className={inputStyle}
                onChange={(e) => setFormData({...formData, ticker: e.target.value})}
                required
              />
            </div>
          </div>

          <div>
            <label className={labelStyle}>Image URL</label>
            <input 
              type="url" 
              placeholder="https://arweave.net/..."
              className={inputStyle}
              onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
              required
            />
          </div>

          <div>
            <label className={labelStyle}>Initial Supply</label>
            <input 
              type="number" 
              placeholder="1000000000"
              className={inputStyle}
              onChange={(e) => setFormData({...formData, supply: e.target.value})}
              required
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-white text-black font-bold py-4 text-xs tracking-[0.3em] hover:bg-zinc-200 transition-colors uppercase mt-4"
          >
            Execute Deployment
          </button>
        </form>
       
        
        
      </div>
    </div>
  );
};

export default MonoLaunchpad;