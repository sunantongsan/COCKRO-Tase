
import React from 'react';
import { UserData } from '../types';
import { formatNumber } from '../utils';

interface Props {
  user: UserData;
}

const Assets: React.FC<Props> = ({ user }) => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-black mb-6 uppercase">My Assets</h2>
      <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 mb-8">
        <div className="flex justify-between items-center mb-4">
          <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Available Balance</span>
          <i className="fa-solid fa-lock text-slate-700 text-xs"></i>
        </div>
        <div className="flex items-baseline space-x-2">
           <h3 className="text-3xl font-black">{formatNumber(user.balance)}</h3>
           <span className="text-amber-500 font-bold text-xs">CKR</span>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3">
           <button className="bg-slate-800 py-3 rounded-xl text-[10px] font-black uppercase text-slate-400 opacity-50 cursor-not-allowed">Transfer</button>
           <button className="bg-slate-800 py-3 rounded-xl text-[10px] font-black uppercase text-slate-400 opacity-50 cursor-not-allowed">Receive</button>
        </div>
      </div>
      <p className="text-[10px] text-slate-600 text-center uppercase tracking-widest font-bold">Transfer features will be enabled<br/>at Mainnet Launch Phase.</p>
    </div>
  );
};

export default Assets;
