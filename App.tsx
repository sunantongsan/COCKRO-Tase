
import React, { useState, useEffect } from 'react';
import { TabType, UserData } from './types';
import MiningDashboard from './components/MiningDashboard';
import Tasks from './components/Tasks';
import Assets from './components/Wallet';
import Profile from './components/Profile';
import { db, auth } from './firebaseConfig';
import { doc, setDoc, onSnapshot, getDocs, collection, query, where, updateDoc, increment } from 'firebase/firestore';
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>(TabType.HOME);
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [onboardingStep, setOnboardingStep] = useState<'WELCOME' | 'ACCOUNT_SETUP' | 'INVITATION'>('WELCOME');
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [usernameInput, setUsernameInput] = useState('');
  const [invitationCodeInput, setInvitationCodeInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        const unsubscribeDoc = onSnapshot(userDocRef, (snapshot) => {
          if (snapshot.exists()) {
            setUser(snapshot.data() as UserData);
          } else {
            setOnboardingStep('ACCOUNT_SETUP');
          }
          setLoading(false);
        }, (err) => {
          console.error("Connectivity error:", err);
          setLoading(false);
        });
        return () => unsubscribeDoc();
      } else {
        setLoading(false);
        setOnboardingStep('WELCOME');
      }
    });
    return () => unsubscribeAuth();
  }, []);

  const handleInitialStart = async () => {
    setLoading(true);
    try {
      await signInAnonymously(auth);
    } catch (error: any) {
      alert("Network synchronization error. Please try again.");
      setLoading(false);
    }
  };

  const handleFinishProfile = async () => {
    const username = usernameInput.trim().toLowerCase();
    if (!firstName || !lastName || username.length < 4) {
      alert("Please provide your name and a username (min 4 chars).");
      return;
    }

    setIsSubmitting(true);
    try {
      const q = query(collection(db, 'users'), where('username', '==', username));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        alert("This username is already taken. Please choose another one.");
        setIsSubmitting(false);
        return;
      }
      setOnboardingStep('INVITATION');
    } catch (e) {
      alert("Validation error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCompleteRegistration = async () => {
    if (!auth.currentUser) return;
    const inviteCode = invitationCodeInput.trim().toUpperCase();
    const myCode = usernameInput.trim().toUpperCase();

    if (inviteCode === myCode) {
      alert("You cannot use your own username as an invitation code.");
      return;
    }

    setIsSubmitting(true);

    try {
      let referrerUid = '';
      
      if (inviteCode) {
        const q = query(collection(db, 'users'), where('referralCode', '==', inviteCode));
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
          const referrerDoc = querySnapshot.docs[0];
          referrerUid = referrerDoc.id;
          
          // Grant 100 CKR bonus to the referrer
          await updateDoc(doc(db, 'users', referrerUid), {
            totalReferrals: increment(1),
            balance: increment(100) 
          });
        } else {
          alert("Invalid invitation code. Please check and try again.");
          setIsSubmitting(false);
          return;
        }
      } else {
        alert("An invitation code is required for network verification.");
        setIsSubmitting(false);
        return;
      }

      // New user receives an initial balance of 10 CKR
      const newUser: UserData = {
        uid: auth.currentUser.uid,
        username: usernameInput.trim().toLowerCase(),
        balance: 10, 
        referralCode: myCode,
        referredBy: referrerUid,
        totalReferrals: 0,
        videoAdsWatched: 0,
        lastVideoResetAt: Date.now(),
        isActive: false
      };

      await setDoc(doc(db, 'users', auth.currentUser.uid), newUser);
      setUser(newUser);
    } catch (error: any) {
      alert("Registration failed: " + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-950 text-white h-full">
        <div className="flex flex-col items-center">
          <img src="https://img2.pic.in.th/pic/cockro.png" className="w-16 h-16 animate-pulse" alt="logo" />
          <p className="mt-4 text-amber-500 font-bold uppercase tracking-widest text-[10px]">Verifying Node...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    if (onboardingStep === 'WELCOME') {
      return (
        <div className="flex flex-col h-full bg-slate-950 text-slate-100 items-center justify-center p-8 text-center">
          <img src="https://img2.pic.in.th/pic/cockro.png" className="w-44 h-44 mb-8" alt="Cockro" />
          <h1 className="text-3xl font-black mb-2 uppercase tracking-tighter">Cockro Network</h1>
          <p className="text-slate-400 text-sm mb-12">Participate in the world's most accessible digital community.</p>
          <button onClick={handleInitialStart} className="w-full bg-amber-500 py-4 rounded-2xl font-black text-black uppercase tracking-widest shadow-xl active:scale-95 transition-transform">
            Start Contribution
          </button>
          <p className="mt-8 text-[9px] text-slate-500 uppercase tracking-widest leading-relaxed">
            By continuing, you agree to our<br/>Global Community Standards
          </p>
        </div>
      );
    }

    if (onboardingStep === 'ACCOUNT_SETUP') {
      return (
        <div className="flex flex-col h-full bg-slate-950 text-slate-100 p-8 pt-16">
          <h2 className="text-2xl font-black uppercase mb-2 text-amber-500">Identity Setup</h2>
          <p className="text-slate-500 text-sm mb-8">Setup your pioneer profile for the network.</p>
          
          <div className="space-y-4">
            <input type="text" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 font-bold" />
            <input type="text" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 font-bold" />
            <input type="text" placeholder="Username (Unique ID)" value={usernameInput} onChange={(e) => setUsernameInput(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 font-bold" />
            <button onClick={handleFinishProfile} disabled={isSubmitting} className="w-full bg-amber-500 py-4 rounded-xl font-black text-black uppercase tracking-widest mt-4">
              {isSubmitting ? 'Checking...' : 'Next Step'}
            </button>
          </div>
        </div>
      );
    }

    if (onboardingStep === 'INVITATION') {
      return (
        <div className="flex flex-col h-full bg-slate-950 text-slate-100 p-8 pt-16 text-center">
          <h2 className="text-2xl font-black uppercase mb-2 text-amber-500">Network Invitation</h2>
          <p className="text-slate-500 text-sm mb-12">Who invited you to the Cockro Network community?</p>
          <input type="text" placeholder="Invitation Code" value={invitationCodeInput} onChange={(e) => setInvitationCodeInput(e.target.value.toUpperCase())} className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-center text-xl font-black tracking-widest mb-6" />
          <button onClick={handleCompleteRegistration} disabled={isSubmitting} className="w-full bg-amber-500 py-4 rounded-xl font-black text-black uppercase tracking-widest">
            {isSubmitting ? 'Processing...' : 'Verify & Join'}
          </button>
          <p className="mt-4 text-[10px] text-slate-500 uppercase">A code is required to ensure genuine network growth.</p>
        </div>
      );
    }
  }

  const renderContent = () => {
    switch (activeTab) {
      case TabType.HOME: return <MiningDashboard user={user} totalUsers={1250} />;
      case TabType.TASK: return <Tasks user={user} />;
      case TabType.WALLET: return <Assets user={user} />;
      case TabType.PROFILE: return <Profile user={user} />;
      default: return <MiningDashboard user={user} totalUsers={1250} />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 max-w-md mx-auto relative overflow-hidden">
      <main className="flex-1 overflow-y-auto pb-24">
        {renderContent()}
      </main>
      <nav className="absolute bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 flex justify-around items-center py-4 px-2 safe-area-bottom z-50">
        <NavButton active={activeTab === TabType.HOME} onClick={() => setActiveTab(TabType.HOME)} icon="fa-house" label="Home" />
        <NavButton active={activeTab === TabType.TASK} onClick={() => setActiveTab(TabType.TASK)} icon="fa-layer-group" label="Missions" />
        <div className="relative -top-6" onClick={() => setActiveTab(TabType.HOME)}>
           <div className="bg-amber-500 p-1 rounded-full shadow-lg ring-4 ring-slate-950">
              <div className="bg-slate-950 rounded-full p-2">
                <img src="https://img2.pic.in.th/pic/cockro.png" className="w-8 h-8 object-contain" alt="core" />
              </div>
           </div>
        </div>
        <NavButton active={activeTab === TabType.WALLET} onClick={() => setActiveTab(TabType.WALLET)} icon="fa-briefcase" label="Assets" />
        <NavButton active={activeTab === TabType.PROFILE} onClick={() => setActiveTab(TabType.PROFILE)} icon="fa-id-card" label="Profile" />
      </nav>
    </div>
  );
};

const NavButton = ({ active, onClick, icon, label }: any) => (
  <button onClick={onClick} className={`flex flex-col items-center transition-colors ${active ? 'text-amber-500' : 'text-slate-500'}`}>
    <i className={`fa-solid ${icon} text-lg mb-1`}></i>
    <span className="text-[9px] font-bold uppercase">{label}</span>
  </button>
);

export default App;
