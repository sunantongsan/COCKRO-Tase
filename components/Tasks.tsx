
import React, { useState, useEffect } from 'react';
import { UserData } from '../types';
import { db } from '../firebaseConfig';
import { doc, updateDoc, increment } from 'firebase/firestore';

interface Props {
  user: UserData;
}

const Tasks: React.FC<Props> = ({ user }) => {
  const [timeLeftToReset, setTimeLeftToReset] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const resetTime = user.lastVideoResetAt + (2 * 60 * 60 * 1000);
      const diff = resetTime - now;
      if (diff <= 0) {
        if (user.videoAdsWatched > 0) resetCounter();
        setTimeLeftToReset(0);
      } else {
        setTimeLeftToReset(diff);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [user.lastVideoResetAt, user.videoAdsWatched]);

  const resetCounter = async () => {
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        videoAdsWatched: 0,
        lastVideoResetAt: Date.now()
      });
    } catch (e) { console.error(e); }
  };

  const handleTaskAction = async () => {
    if (user.videoAdsWatched >= 5) {
      alert("Cool down active. Ready in " + formatTime(timeLeftToReset));
      return;
    }
    alert("Support session complete! +50 CKR Points added.");
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        videoAdsWatched: increment(1),
        balance: increment(50)
      });
    } catch (e) { console.error(e); }
  };

  const formatTime = (ms: number) => {
    if (ms <= 0) return "Ready";
    const totalSecs = Math.floor(ms / 1000);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-black mb-6 uppercase">Ecosystem Support</h2>
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 mb-8">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center text-black shadow-lg"><i className="fa-solid fa-play"></i></div>
            <div>
               <h3 className="font-bold text-sm">Video Contributions</h3>
               <p className="text-[10px] text-slate-500 uppercase">Limit: 5 sessions / 2h</p>
            </div>
          </div>
          <span className="text-xs font-black text-amber-500">{(5 - user.videoAdsWatched)} Left</span>
        </div>
        <div className="flex justify-between mb-8 px-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 ${i <= user.videoAdsWatched ? 'bg-amber-500 border-amber-500 text-black' : 'bg-slate-950 border-slate-800 text-slate-800'}`}>
              <i className={`fa-solid ${i <= user.videoAdsWatched ? 'fa-check' : 'fa-circle'}`}></i>
            </div>
          ))}
        </div>
        <button onClick={handleTaskAction} disabled={user.videoAdsWatched >= 5} className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-widest ${user.videoAdsWatched >= 5 ? 'bg-slate-800 text-slate-600' : 'bg-amber-500 text-black'}`}>
          {user.videoAdsWatched >= 5 ? `Next session in ${formatTime(timeLeftToReset)}` : 'Watch & Contribute (+50 CKR)'}
        </button>
      </div>
      <h3 className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-4">Community Tasks</h3>
      <div className="space-y-3">
        <SocialTask icon="fa-telegram" label="Join Global Channel" reward="50" color="bg-sky-600" />
        <SocialTask icon="fa-x-twitter" label="Follow Ecosystem X" reward="30" color="bg-white text-black" />
      </div>
    </div>
  );
};

const SocialTask = ({ icon, label, reward, color }: any) => (
  <div className="bg-slate-900/50 p-4 rounded-2xl flex items-center justify-between border border-slate-800">
    <div className="flex items-center space-x-4">
      <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center text-lg`}><i className={`fa-brands ${icon}`}></i></div>
      <h4 className="font-bold text-sm">{label}</h4>
    </div>
    <span className="text-green-400 font-bold text-xs">+{reward}</span>
  </div>
);

export default Tasks;
