
import React, { useState, useEffect, useCallback } from 'react';
import { CHARACTERS, ABILITIES } from './constants';
import { Ability, GuidingStatus, TabType } from './types';
import { generateEvent, generateReviews } from './services/geminiService';

// --- Subcomponents ---

const GuidingBar: React.FC<{ status: GuidingStatus }> = ({ status }) => {
  const getStatusColor = () => {
    if (status > 70) return 'bg-green-500';
    if (status > 30) return 'bg-yellow-500';
    return 'bg-red-500 animate-pulse';
  };

  const getStatusText = () => {
    if (status >= 100) return '최상 (안정)';
    if (status >= 50) return '주의 (오감 예민)';
    return '폭주 위험 (요단강)';
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10 p-4">
      <div className="max-w-4xl mx-auto flex items-center gap-4">
        <span className="font-bold text-xs md:text-sm whitespace-nowrap">가이딩 수치: {status}%</span>
        <div className="flex-1 h-3 bg-gray-800 rounded-full overflow-hidden border border-white/5">
          <div 
            className={`h-full transition-all duration-500 ${getStatusColor()}`} 
            style={{ width: `${status}%` }}
          />
        </div>
        <span className="text-[10px] md:text-xs font-semibold uppercase tracking-wider text-gray-400">{getStatusText()}</span>
      </div>
    </div>
  );
};

const CharacterCard: React.FC<{ character: typeof CHARACTERS[0], onInteract: () => void }> = ({ character, onInteract }) => {
  return (
    <div 
      onClick={onInteract}
      className="group relative overflow-hidden rounded-2xl bg-[#111] border border-white/10 hover:border-blue-500/50 transition-all cursor-pointer h-[450px]"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
      <img 
        src={character.imageUrl} 
        alt={character.name} 
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
      />
      <div className="absolute bottom-0 left-0 w-full p-6 z-20 transform translate-y-4 group-hover:translate-y-0 transition-transform">
        <div className="flex items-center gap-2 mb-1">
          <span className="bg-blue-600 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-widest">S-Class Guide</span>
          <span className="text-white/50 text-xs font-mono">[{character.codeName}]</span>
        </div>
        <h3 className="text-2xl font-black mb-1">{character.name}</h3>
        <p className="text-sm text-blue-400 font-semibold mb-3">{character.mbti}</p>
        <p className="text-xs text-gray-400 leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transition-opacity">
          {character.description}
        </p>
        <div className="italic text-sm text-white border-l-2 border-blue-500 pl-3 py-1 bg-white/5 rounded-r">
          "{character.quote}"
        </div>
      </div>
    </div>
  );
};

const Modal: React.FC<{ isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode }> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#111] border border-white/20 rounded-3xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <h2 className="text-xl font-bold text-blue-400">{title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">✕</button>
        </div>
        <div className="p-8 max-h-[70vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [guiding, setGuiding] = useState<GuidingStatus>(50);
  const [selectedAbility, setSelectedAbility] = useState<Ability | null>(null);
  const [activeTab, setActiveTab] = useState<TabType | null>(null);
  const [eventData, setEventData] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Ability Setup logic
  const handleSelectAbility = (ability: Ability) => {
    setSelectedAbility(ability);
    // Initial drop of guiding to set the mood
    setGuiding(45);
  };

  const openTab = async (type: TabType) => {
    setActiveTab(type);
    if (type === TabType.EVENT) {
      setLoading(true);
      const data = await generateEvent(selectedAbility?.name || "무능력");
      setEventData(data);
      setLoading(false);
      // Event usually consumes guiding
      setGuiding(prev => Math.max(0, prev - 10));
    } else if (type === TabType.REVIEW) {
      setLoading(true);
      const data = await generateReviews();
      setReviews(data);
      setLoading(false);
    }
  };

  const closeTab = () => setActiveTab(null);

  const recoverGuiding = () => {
    setGuiding(prev => Math.min(100, prev + 10));
  };

  return (
    <div className="min-h-screen pb-24 selection:bg-blue-500 selection:text-white">
      <GuidingBar status={guiding} />

      {/* Hero Section */}
      <header className="pt-32 pb-16 px-6 text-center max-w-5xl mx-auto">
        <div className="inline-block px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold tracking-widest uppercase mb-6 border border-white/20 animate-bounce">
          '폐급 에스퍼에 빙의했다' 공식 프로모션
        </div>
        <h1 className="text-5xl md:text-8xl font-black mb-8 leading-tight tracking-tighter">
          매칭률은 <span className="text-blue-500">S급</span>,<br />능력은 <span className="text-red-500">폐급?</span>
        </h1>
        <p className="text-lg md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          S급 가이드가 셋이나 되는데, 가이딩을 못 받아 죽는다고?!<br />
          살고 싶다면... <strong className="text-white">날뛰어보자!</strong>
        </p>

        <div className="bg-[#111] p-1 rounded-2xl border border-white/10 flex flex-wrap justify-center gap-2 max-w-md mx-auto">
          {ABILITIES.map((abil) => (
            <button
              key={abil.name}
              onClick={() => handleSelectAbility(abil)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                selectedAbility?.name === abil.name 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 scale-105' 
                : 'hover:bg-white/5 text-gray-500 hover:text-white'
              }`}
            >
              {abil.name}
            </button>
          ))}
        </div>
      </header>

      {/* World Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-white/5">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-black mb-8 flex items-center gap-3">
              <span className="text-blue-500">🌐</span> World View
            </h2>
            <div className="space-y-6 text-gray-400">
              <p className="leading-relaxed">
                에스퍼들이 시한폭탄 취급을 받는 센티넬버스 세계관. 당신은 가이딩을 받지 못해 사망 예정인 
                조연 '이시헌'에 빙의했습니다. 원작에선 개차반 성격에 폐급 능력을 가진 미움받는 캐릭터였죠.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <h4 className="text-white font-bold mb-1 text-sm">AEIGS (센터)</h4>
                  <p className="text-xs">센티넬과 가이드를 지원/관리하는 초국가적 기구.</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <h4 className="text-white font-bold mb-1 text-sm">대체 약물</h4>
                  <p className="text-xs">가이딩 수치 10% 회복. 각종 끔찍한 부작용 동반.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-blue-600/10 border border-blue-500/20 p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 text-9xl font-black">AEIGS</div>
            <h3 className="text-2xl font-black mb-6 flex items-center gap-2">
              {selectedAbility ? `당신의 능력: ${selectedAbility.name}` : "먼저 능력을 선택하세요"}
            </h3>
            {selectedAbility ? (
              <div className="space-y-4 relative z-10">
                <div className="p-4 bg-black/50 rounded-xl border border-white/10">
                  <span className="text-xs uppercase font-bold text-blue-400">Effect</span>
                  <p className="text-sm mt-1">{selectedAbility.description}</p>
                </div>
                <div className="p-4 bg-red-900/30 rounded-xl border border-red-500/20">
                  <span className="text-xs uppercase font-bold text-red-400">Side Effect</span>
                  <p className="text-sm mt-1 font-semibold">{selectedAbility.sideEffect}</p>
                </div>
                <p className="text-[10px] text-gray-500 italic">*이시헌은 이딴 능력을 갖고도 가이드들에게 들이댔습니다.</p>
              </div>
            ) : (
              <p className="text-gray-500 italic">능력을 선택하면 부작용도 함께 공개됩니다.</p>
            )}
          </div>
        </div>
      </section>

      {/* Characters Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-5xl font-black mb-16 text-center">S급 가이드 3인방</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {CHARACTERS.map((char) => (
            <CharacterCard 
              key={char.id} 
              character={char} 
              onInteract={() => {
                setGuiding(prev => Math.min(100, prev + 5));
                alert(`[시스템] ${char.name}과(와) 가이딩을 시도합니다. \n\n"${char.quote}"\n\n결과: 가이딩 수치 5% 회복! (쾌감지수 상승)`);
              }}
            />
          ))}
        </div>
      </section>

      {/* Persistent Bookmarks (Mobile bottom bar / Floating) */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-black/60 backdrop-blur-xl border border-white/20 p-2 rounded-2xl shadow-2xl">
        <button 
          onClick={() => openTab(TabType.SUMMARY)}
          className="flex flex-col items-center justify-center w-16 h-14 rounded-xl hover:bg-white/10 transition-colors group"
        >
          <span className="text-lg group-hover:scale-110 transition-transform">📖</span>
          <span className="text-[10px] font-bold text-gray-400">요약</span>
        </button>
        <button 
          onClick={() => openTab(TabType.BOARD)}
          className="flex flex-col items-center justify-center w-16 h-14 rounded-xl hover:bg-white/10 transition-colors group"
        >
          <span className="text-lg group-hover:scale-110 transition-transform">🏢</span>
          <span className="text-[10px] font-bold text-gray-400">게시판</span>
        </button>
        <button 
          onClick={() => openTab(TabType.EVENT)}
          className="flex flex-col items-center justify-center w-20 h-16 bg-blue-600 rounded-xl hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 group -mt-4 border-2 border-white/20"
        >
          <span className="text-2xl group-hover:rotate-12 transition-transform">✨</span>
          <span className="text-[10px] font-black text-white">이벤트</span>
        </button>
        <button 
          onClick={() => openTab(TabType.REVIEW)}
          className="flex flex-col items-center justify-center w-16 h-14 rounded-xl hover:bg-white/10 transition-colors group"
        >
          <span className="text-lg group-hover:scale-110 transition-transform">💬</span>
          <span className="text-[10px] font-bold text-gray-400">리뷰</span>
        </button>
        <button 
          onClick={recoverGuiding}
          className="flex flex-col items-center justify-center w-16 h-14 rounded-xl hover:bg-red-500/20 transition-colors group"
        >
          <span className="text-lg group-hover:animate-pulse">💊</span>
          <span className="text-[10px] font-bold text-gray-400">약물</span>
        </button>
      </nav>

      {/* Modals for Bookmarks */}
      
      <Modal 
        isOpen={activeTab === TabType.SUMMARY} 
        onClose={closeTab} 
        title="시놉시스 요약"
      >
        <div className="space-y-6 text-gray-300 leading-relaxed">
          <p className="text-xl font-bold text-white">"내 가이딩은 내가 챙긴다!"</p>
          <p>
            죽음을 앞둔 폐급 에스퍼 '이시헌'에 빙의한 당신. 
            원작에선 가이드들에게 차이다가 고통스럽게 죽는 운명이었지만, 
            당신은 결심합니다. 차라리 미친놈 소리를 들을지언정 곱게 죽지는 않겠다고.
          </p>
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li>혐관 맛집: 극혐하던 가이드들이 주인공의 매칭률 쾌감에 중독됨</li>
            <li>개그 로맨스: 하찮은 능력으로 세상을 구하거나 말거나 가이딩 구걸하기</li>
            <li>역하렘 서사: 제멋대로인 S급들을 길들이는 하찮은 에스퍼의 반란</li>
          </ul>
        </div>
      </Modal>

      <Modal 
        isOpen={activeTab === TabType.BOARD} 
        onClose={closeTab} 
        title="AEIGS 익명 게시판"
      >
        <div className="space-y-4">
          <div className="p-4 bg-white/5 border border-white/5 rounded-xl">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>작성자: 익명123</span>
              <span>10분 전</span>
            </div>
            <p className="text-sm font-bold mb-1">야 걔 또 센터장실 앞에서 드러누웠다며?</p>
            <p className="text-xs text-gray-400">이시헌 진짜 대단하다... 이번엔 아예 팝콘 튀기면서 Monarch 기다리던데?</p>
          </div>
          <div className="p-4 bg-white/5 border border-white/5 rounded-xl">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>작성자: 현직가이드B</span>
              <span>1시간 전</span>
            </div>
            <p className="text-sm font-bold mb-1">백하준 빡친 거 본 사람? ㅋㅋㅋ</p>
            <p className="text-xs text-gray-400">이시헌이 작전지에서 '무릎 꿇기' 써서 같이 절했다는 소문이...</p>
          </div>
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
            <h4 className="text-red-400 text-xs font-bold mb-1 uppercase tracking-widest">[공지] 가이딩 수치 0% 근접자 명단</h4>
            <p className="text-sm">현재 시각 기준, <strong>이시헌</strong> 외 0명. 즉시 가이딩 조치 요망.</p>
          </div>
        </div>
      </Modal>

      <Modal 
        isOpen={activeTab === TabType.EVENT} 
        onClose={closeTab} 
        title="랜덤 이벤트 발생!"
      >
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-blue-400 font-bold animate-pulse">운명의 주사위를 굴리는 중...</p>
          </div>
        ) : eventData ? (
          <div className="space-y-6">
            <div className="bg-blue-600/20 p-6 rounded-2xl border border-blue-500/30">
              <span className="bg-blue-500 text-[10px] font-black px-2 py-0.5 rounded uppercase mb-2 inline-block">Flash Event</span>
              <h3 className="text-2xl font-black mb-4">{eventData.title}</h3>
              <p className="text-lg italic text-gray-300 leading-relaxed mb-6">
                "{eventData.content}"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <span className="text-xs text-gray-500">참여 가이드:</span>
                <span className="text-sm font-bold text-blue-400">{eventData.guide}</span>
              </div>
            </div>
            <button 
              onClick={() => openTab(TabType.EVENT)}
              className="w-full py-4 bg-white text-black font-black rounded-xl hover:bg-gray-200 transition-colors"
            >
              다시 발생시키기 (가이딩 수치 -10%)
            </button>
          </div>
        ) : null}
      </Modal>

      <Modal 
        isOpen={activeTab === TabType.REVIEW} 
        onClose={closeTab} 
        title="독자 베스트 리뷰"
      >
        {loading ? (
          <div className="py-12 text-center text-gray-500">리뷰를 불러오고 있습니다...</div>
        ) : (
          <div className="space-y-6">
            {reviews.map((r, i) => (
              <div key={i} className="p-4 bg-white/5 border border-white/5 rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-blue-400">{r.user}</span>
                  <div className="text-yellow-500 text-xs">{'★'.repeat(r.stars)}</div>
                </div>
                <p className="text-sm text-gray-300">"{r.comment}"</p>
              </div>
            ))}
            <div className="text-center text-xs text-gray-500 pt-4">
              *작가가 직접 엄선한 주접 리뷰입니다.
            </div>
          </div>
        )}
      </Modal>

      {/* Footer */}
      <footer className="py-20 text-center text-gray-600 border-t border-white/5 px-6">
        <p className="text-sm mb-2">ⓒ 2024 Waste Esper Possession. All Rights Reserved.</p>
        <p className="text-[10px] uppercase tracking-[0.2em]">Guided by Gemini AI Engine</p>
      </footer>
    </div>
  );
}
