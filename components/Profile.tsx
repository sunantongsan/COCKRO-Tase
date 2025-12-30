import React, { useState } from 'react';
import { UserData } from '../types';

interface Props {
  user: UserData;
}

const Profile: React.FC<Props> = ({ user }) => {
  const [showBuildTools, setShowBuildTools] = useState(false);

  const copyReferral = () => {
    navigator.clipboard.writeText(user.referralCode);
    alert("Referral code copied!");
  };

  const copyKeystoreCommand = () => {
    const cmd = `keytool -genkey -v -keystore keystore.jks -alias cockro-key -keyalg RSA -keysize 2048 -validity 10000 -storepass Dang.2519 -keypass Dang.2519 -dname "CN=Cockro Network, OU=Development, O=Cockro, L=Bangkok, S=Bangkok, C=TH"`;
    navigator.clipboard.writeText(cmd);
    alert("Keytool command copied to clipboard!");
  };

  return (
    <div className="p-6 pb-32">
      {/* Header Profile */}
      <div className="flex flex-col items-center mb-8">
        <div className="relative">
          <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-amber-500 to-orange-600 p-1 shadow-xl shadow-orange-900/20">
             <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center overflow-hidden">
               <img src="https://img2.pic.in.th/pic/cockro.png" className="w-20 h-20 object-contain" alt="user avatar" />
             </div>
          </div>
          <div className="absolute bottom-0 right-0 bg-green-500 w-6 h-6 rounded-full border-4 border-slate-950 flex items-center justify-center">
            <i className="fa-solid fa-check text-[10px] text-white"></i>
          </div>
        </div>
        <h2 className="text-2xl font-black uppercase tracking-tight mt-4">{user.username}</h2>
        <div className="flex items-center space-x-2 mt-1">
          <span className="text-[9px] text-amber-500 font-black tracking-[0.2em] bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 uppercase">
            Pioneer Phase 1
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-3xl">
          <p className="text-[9px] text-slate-500 font-bold uppercase mb-1">Total Balance</p>
          <p className="text-xl font-black text-white">{user.balance.toLocaleString()}<span className="text-[10px] text-amber-500 ml-1">CKR</span></p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-3xl">
          <p className="text-[9px] text-slate-500 font-bold uppercase mb-1">Referral Team</p>
          <p className="text-xl font-black text-white">{user.totalReferrals}<span className="text-[10px] text-slate-500 ml-1">Nodes</span></p>
        </div>
      </div>

      {/* Ambassador Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-6 mb-6 relative overflow-hidden">
         <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl"></div>
         <div className="flex items-center space-x-2 mb-2">
           <i className="fa-solid fa-users-rays text-amber-500"></i>
           <h3 className="text-sm font-bold text-white uppercase tracking-wider">Growth Ambassador</h3>
         </div>
         <p className="text-[11px] text-slate-400 mb-4 leading-relaxed">Expand the network. Referrers earn <span className="text-amber-500 font-bold">100 CKR</span> per verified pioneer joining.</p>
         
         <div className="bg-slate-950 p-4 rounded-2xl flex items-center justify-between border border-slate-800 shadow-inner">
            <div>
               <p className="text-[10px] text-slate-500 uppercase mb-1 font-bold">Verification Code</p>
               <p className="text-xl font-black tracking-widest text-white uppercase">{user.referralCode}</p>
            </div>
            <button 
              onClick={copyReferral}
              className="bg-amber-500 hover:bg-amber-400 text-slate-900 w-12 h-12 rounded-xl transition-all shadow-lg shadow-amber-900/20 active:scale-90"
            >
              <i className="fa-solid fa-copy text-lg"></i>
            </button>
         </div>
      </div>

      {/* Settings List */}
      <div className="space-y-2 mb-8">
         <SettingRow icon="fa-user-shield" label="KYC Verification" sub="Coming Soon" />
         <SettingRow icon="fa-terminal" label="Build & Keystore Tools" onClick={() => setShowBuildTools(!showBuildTools)} isToggle />
         
         {showBuildTools && (
           <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-5 mt-2 animate-in slide-in-from-top-2 duration-300">
             <h4 className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-3">Keystore Configuration</h4>
             <div className="space-y-3 text-[11px]">
               <div className="flex justify-between border-b border-slate-800 pb-2">
                 <span className="text-slate-500">Alias</span>
                 <span className="font-mono text-white">cockro-key</span>
               </div>
               <div className="flex justify-between border-b border-slate-800 pb-2">
                 <span className="text-slate-500">Password</span>
                 <span className="font-mono text-white">Dang.2519</span>
               </div>
               <div className="mt-4">
                 <p className="text-slate-400 mb-2 leading-relaxed">To generate your <code className="text-amber-500">keystore.jks</code> file locally, use this command:</p>
                 <button 
                   onClick={copyKeystoreCommand}
                   className="w-full bg-slate-950 border border-slate-800 p-3 rounded-xl font-mono text-[9px] text-left text-slate-400 hover:text-amber-500 transition-colors break-all"
                 >
                   keytool -genkey -v -keystore keystore.jks ... (Click to copy)
                 </button>
               </div>
             </div>
           </div>
         )}

         <SettingRow icon="fa-circle-info" label="Network Whitepaper" />
         <SettingRow icon="fa-right-from-bracket" label="Disconnect Session" color="text-red-500" />
      </div>

      <div className="flex flex-col items-center mt-8">
        <img src="https://img2.pic.in.th/pic/cockro.png" className="w-10 h-10 opacity-10 grayscale mb-2" alt="footer logo" />
        <p className="text-center text-[9px] text-slate-700 uppercase tracking-[0.4em] font-black">Secure Pioneer Access v1.0.9</p>
      </div>
    </div>
  );
};

const SettingRow = ({ icon, label, sub, color = "text-white", onClick, isToggle }: any) => (
  <div 
    onClick={onClick}
    className="flex items-center justify-between py-4 px-4 bg-slate-900/30 border border-transparent hover:border-slate-800 rounded-2xl transition-all active:scale-[0.98] cursor-pointer"
  >
     <div className="flex items-center space-x-4">
        <div className="w-10 h-10 flex items-center justify-center text-slate-400 bg-slate-900 rounded-xl">
           <i className={`fa-solid ${icon} text-sm`}></i>
        </div>
        <div>
          <span className={`text-sm font-bold tracking-tight ${color}`}>{label}</span>
          {sub && <p className="text-[9px] text-slate-600 font-bold uppercase mt-0.5">{sub}</p>}
        </div>
     </div>
     <i className={`fa-solid ${isToggle ? 'fa-chevron-down' : 'fa-chevron-right'} text-[10px] text-slate-700`}></i>
  </div>
);

export default Profile;