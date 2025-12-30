import React, { useState, useEffect } from 'react';
import { UserData } from '../types';
import { calculateMiningRate, formatNumber, formatInt } from '../utils';
import { db } from '../firebaseConfig';
import { doc, updateDoc, increment } from 'firebase/firestore';

interface Props {
  user: UserData;
  totalUsers: number;
}

const MiningDashboard: React.FC<Props> = ({ user, totalUsers }) => {
  const [sessionTimeLeft, setSessionTimeLeft] = useState<number>(0);
  const currentRate = calculateMiningRate(totalUsers);

  useEffect(() => {
    if (user.isActive && user.lastSyncedAt) {
      const interval = setInterval(() => {
        const now = Date.now();
        const sessionEnd = user.lastSyncedAt! + (60 * 60 * 1000);
        const diff = sessionEnd - now;
        if (diff <= 0) {
          finalizeSession();
          setSessionTimeLeft(0);
        } else {
          setSessionTimeLeft(diff);
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [user.isActive, user.lastSyncedAt]);

  const startSession = async () => {
    if (user.isActive) return;
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        isActive: true,
        lastSyncedAt: Date.now()
      });
    } catch (e) { console.error(e); }
  };

  const finalizeSession = async () => {
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        isActive: false,
        balance: increment(currentRate)
      });
    } catch (e) { console.error(e); }
  };

  const formatTime = (ms: number) => {
    const totalSecs = Math.floor(ms / 1000);
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col p-6 space-y-6">
      <div className="flex justify-between items-center bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center space-x-3">
          <img src="https://img2.pic.in.th/pic/cockro.png" className="w-10 h-10 object-contain" alt="logo" />
          <div>
            <h2 className="font-bold text-sm">@{user.username}</h2>
            <p className="text-[10px] text-amber-500 font-bold uppercase">Active Pioneer</p>
          </div>
        </div>
        <div className="text-right">
           <p className="text-[9px] text-slate-500 uppercase font-bold">Community Reach</p>
           <p className="text-xs font-black">{formatInt(totalUsers)} members</p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-slate-900 to-amber-950/20 rounded-[2rem] p-8 border border-slate-800 shadow-xl">
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-2">My Network Recognition</p>
        <div className="flex items-center space-x-3">
          <h1 className="text-4xl font-black text-white">{formatNumber(user.balance)}</h1>
          <span className="text-amber-500 font-bold text-xs">CKR</span>
        </div>
        <div className="mt-8 flex justify-between items-center">
          <div>
             <p className="text-[9px] text-slate-500 uppercase font-bold">Contribution Speed</p>
             <p className="text-sm font-black text-green-400">+{formatInt(currentRate)} points/h</p>
          </div>
          <button onClick={() => alert("Points updated!")} className="bg-amber-500 text-black font-bold px-4 py-2 rounded-xl text-[10px] uppercase shadow-lg">Refresh Sync</button>
        </div>
      </div>

      <div className="flex flex-col items-center py-4">
        <button onClick={startSession} disabled={user.isActive} className={`w-52 h-52 rounded-full flex flex-col items-center justify-center transition-all ${user.isActive ? 'bg-slate-900 border-4 border-amber-500/30' : 'bg-amber-500 shadow-2xl active:scale-95'}`}>
          {user.isActive ? (
            <>
              <div className="w-20 h-20 mb-3 animate-pulse"><img src="https://img2.pic.in.th/pic/cockro.png" className="w-full h-full object-contain" alt="anim" /></div>
              <span className="text-3xl font-black text-amber-500">{formatTime(sessionTimeLeft)}</span>
              <span className="text-[9px] text-slate-500 font-bold uppercase mt-1 tracking-widest">Network Active</span>
            </>
          ) : (
            <>
              <img src="https://img2.pic.in.th/pic/cockro.png" className="w-24 h-24 mb-2 drop-shadow-lg" alt="idle" />
              <span className="text-xs font-black text-black uppercase tracking-widest">Sync Network</span>
            </>
          )}
        </button>
      </div>

      <div className="space-y-3">
        <h3 className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Community Tasks</h3>
        <div className="bg-slate-900 p-4 rounded-2xl flex justify-between items-center border border-slate-800">
           <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500"><i className="fa-solid fa-users text-sm"></i></div>
              <div><h4 className="font-bold text-sm">Ambassador Link</h4><p className="text-[10px] text-slate-500">Share with new pioneers</p></div>
           </div>
           <span className="text-amber-500 font-black text-xs">+100 CKR</span>
        </div>
      </div>
    </div>
  );
};

export default MiningDashboard;