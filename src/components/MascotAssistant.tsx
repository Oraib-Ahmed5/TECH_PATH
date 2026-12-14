import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Mic,
  MicOff,
  Minimize2,
  Send,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { MascotRobot, type MascotMood } from './MascotRobot';
import { generateMascotReply } from '../utils/mascotAI';
import { getSpecializationBySlug } from '../data/specializations';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  actionLink?: string;
  actionLabel?: string;
  suggestions?: string[];
}

interface SpeechRecognitionAlternative {
  transcript: string;
}

interface SpeechRecognitionResult {
  0: SpeechRecognitionAlternative;
}

interface SpeechRecognitionEvent {
  results: {
    0: SpeechRecognitionResult;
  };
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

export const MascotAssistant: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [showWelcomeBubble, setShowWelcomeBubble] = useState(true);
  const [bubbleText, setBubbleText] = useState(
    'Welcome to TECH PATH! 👋 Pick any IT field and I will guide you through it.'
  );
  const [tipIndex, setTipIndex] = useState(0);
  const [mood, setMood] = useState<MascotMood>('welcome');
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: 'Welcome to TECH PATH! 👋 Ask me about any IT field, career path, or what to learn next!',
      suggestions: [
        'What is AI Models?',
        'Explain Cybersecurity',
        'Best field for beginners?',
      ],
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const sttConstructor: SpeechRecognitionConstructor | undefined =
    typeof window !== 'undefined'
      ? (window as unknown as {
          SpeechRecognition?: SpeechRecognitionConstructor;
          webkitSpeechRecognition?: SpeechRecognitionConstructor;
        }).SpeechRecognition ||
        (window as unknown as {
          webkitSpeechRecognition?: SpeechRecognitionConstructor;
        }).webkitSpeechRecognition
      : undefined;

  // React automatically whenever the user navigates to a new page
  useEffect(() => {
    const slug = location.pathname.replace(/^\//, '');
    const spec = getSpecializationBySlug(slug);

    setTipIndex(0);
    setShowWelcomeBubble(true);

    if (spec) {
      setMood('pointing');
      setBubbleText(
        `Welcome to ${spec.name.en}! ${spec.shortDescription.en}`
      );
    } else if (location.pathname === '/quiz') {
      setMood('excited');
      setBubbleText(
        'Ready to find your ideal IT field? Answer these quick questions and I will recommend a path!'
      );
    } else if (location.pathname === '/compare') {
      setMood('pointing');
      setBubbleText(
        'Here you can compare any two IT fields side by side—skills, careers, and roadmaps!'
      );
    } else if (location.pathname === '/dictionary') {
      setMood('talking');
      setBubbleText(
        'Need a quick definition? Search any tech term in the IT Dictionary here!'
      );
    } else {
      setMood('welcome');
      setBubbleText(
        'Welcome to TECH PATH! 👋 Pick any IT field on this page and I will explain it for you.'
      );
    }

    const timer = setTimeout(() => {
      setMood((prev) => (prev === 'talking' ? prev : 'idle'));
    }, 3200);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  const handleNextPageTip = () => {
    const slug = location.pathname.replace(/^\//, '');
    const spec = getSpecializationBySlug(slug);
    if (!spec) {
      openChat();
      return;
    }

    const nextIdx = (tipIndex + 1) % 4;
    setTipIndex(nextIdx);
    setMood('excited');
    setTimeout(() => setMood('idle'), 2000);

    if (nextIdx === 0) {
      setBubbleText(`${spec.name.en}: ${spec.shortDescription.en}`);
    } else if (nextIdx === 1) {
      const roles = spec.careers.map((c) => c.title.en).slice(0, 3).join(', ');
      setBubbleText(`💼 Careers in ${spec.name.en}: ${roles}.`);
    } else if (nextIdx === 2) {
      const skills = spec.keySkills.en.slice(0, 4).join(', ');
      setBubbleText(`🛠️ Key skills to learn: ${skills}.`);
    } else {
      const firstStep = spec.roadmap[0]?.title.en ?? 'Fundamentals';
      setBubbleText(`🗺️ Start your roadmap with: ${firstStep}.`);
    }
  };

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  // Cancel speech on unmount
  useEffect(() => {
    return () => {
      if (speechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speechSupported]);

  const speakText = (text: string, targetMoodAfter: MascotMood = 'idle') => {
    if (!speechSupported || !voiceEnabled) {
      setMood(targetMoodAfter);
      setTimeout(() => setMood('idle'), 2200);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 1.02;
    utterance.pitch = 1.08;
    utterance.onstart = () => setMood('talking');
    utterance.onend = () => setMood('idle');
    utterance.onerror = () => setMood('idle');
    window.speechSynthesis.speak(utterance);
  };

  const handleSend = (customText?: string) => {
    const text = (customText ?? input).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
    };
    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInput('');
    setIsTyping(true);
    setMood('thinking');

    setTimeout(() => {
      const reply = generateMascotReply(text, location.pathname);
      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: reply.text,
        actionLink: reply.actionLink,
        actionLabel: reply.actionLabel,
        suggestions: reply.suggestions,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
      speakText(reply.text, reply.mood);
    }, 550);
  };

  const toggleVoiceInput = () => {
    if (!sttConstructor) return;

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const recognition = new sttConstructor();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      setIsListening(false);
      handleSend(transcript);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    setIsListening(true);
    setMood('excited');
    recognition.start();
  };

  const toggleSpeaker = () => {
    if (voiceEnabled && speechSupported) {
      window.speechSynthesis.cancel();
      setMood('idle');
    }
    setVoiceEnabled((prev) => !prev);
  };

  const openChat = () => {
    setIsOpen(true);
    setShowWelcomeBubble(false);
    setMood('excited');
    setTimeout(() => setMood('idle'), 1600);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      {/* Chat Window */}
      {isOpen && (
        <div
          className="pointer-events-auto w-[calc(100vw-2rem)] sm:w-96 max-h-[75vh] flex flex-col rounded-2xl glass-panel shadow-2xl shadow-cyan-950/40 overflow-hidden transition-all duration-200"
          role="dialog"
          aria-label="Byte AI Assistant"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700/60 bg-[#0D1B30]/90">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#071426] border border-cyan-500/30 flex items-center justify-center overflow-hidden">
                <MascotRobot mood={mood} size={38} />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-bold text-sm text-[#F8FAFC]">
                    TECH PATH
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <p className="text-[11px] text-[#94A3B8]">
                  IT Fields Learning Guide
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {speechSupported && (
                <button
                  type="button"
                  onClick={toggleSpeaker}
                  title={voiceEnabled ? 'Mute voice' : 'Enable voice'}
                  aria-label={voiceEnabled ? 'Mute voice' : 'Enable voice'}
                  className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#22D3EE] hover:bg-slate-800/70 transition-colors"
                >
                  {voiceEnabled ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Minimize"
                aria-label="Minimize chat"
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/70 transition-colors"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  if (speechSupported) window.speechSynthesis.cancel();
                }}
                title="Close"
                aria-label="Close chat"
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-rose-400 hover:bg-slate-800/70 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#071426]/65">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] text-white rounded-br-sm'
                      : 'bg-[#0D1B30]/95 border border-slate-700/60 text-[#F8FAFC] rounded-bl-sm'
                  }`}
                >
                  <p>{msg.text}</p>

                  {msg.actionLink && msg.actionLabel && (
                    <button
                      type="button"
                      onClick={() => {
                        navigate(msg.actionLink!);
                        setMood('excited');
                      }}
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] hover:underline"
                    >
                      <span>{msg.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {msg.sender === 'bot' && msg.suggestions && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {msg.suggestions.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => handleSend(s)}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-slate-800/80 border border-cyan-500/25 text-[#22D3EE] hover:bg-cyan-500/15 transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-[#0D1B30]/95 border border-slate-700/60 w-fit">
                <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-bounce" />
                <span
                  className="w-2 h-2 rounded-full bg-[#22D3EE] animate-bounce"
                  style={{ animationDelay: '0.15s' }}
                />
                <span
                  className="w-2 h-2 rounded-full bg-[#22D3EE] animate-bounce"
                  style={{ animationDelay: '0.3s' }}
                />
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 p-3 border-t border-slate-700/60 bg-[#0D1B30]/90"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about any IT field..."
              className="flex-1 bg-[#071426] border border-slate-700/80 rounded-xl px-3 py-2 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#22D3EE]"
            />
            {sttConstructor && (
              <button
                type="button"
                onClick={toggleVoiceInput}
                title={isListening ? 'Stop listening' : 'Ask with voice'}
                aria-label={isListening ? 'Stop listening' : 'Ask with voice'}
                className={`p-2 rounded-xl border transition-colors ${
                  isListening
                    ? 'bg-rose-500/20 border-rose-500 text-rose-400 animate-pulse'
                    : 'bg-[#071426] border-slate-700/80 text-[#94A3B8] hover:text-[#22D3EE]'
                }`}
              >
                {isListening ? (
                  <MicOff className="w-4 h-4" />
                ) : (
                  <Mic className="w-4 h-4" />
                )}
              </button>
            )}
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
              className="p-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white disabled:opacity-40 hover:opacity-90 transition-opacity"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Auto-Welcome / Page-Aware Explanation Bubble */}
      {!isOpen && showWelcomeBubble && (
        <div className="pointer-events-auto relative max-w-[270px] rounded-2xl rounded-br-sm glass-panel px-3.5 py-3 shadow-lg border border-cyan-500/35 text-xs text-[#F8FAFC]">
          <button
            type="button"
            onClick={() => setShowWelcomeBubble(false)}
            aria-label="Dismiss welcome message"
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-slate-800 border border-slate-600 text-[#94A3B8] hover:text-white flex items-center justify-center text-[10px]"
          >
            ✕
          </button>
          <p className="leading-relaxed">{bubbleText}</p>
          <div className="flex items-center gap-2 mt-2.5 pt-2 border-t border-slate-700/60">
            <button
              type="button"
              onClick={handleNextPageTip}
              className="text-[11px] font-semibold text-[#22D3EE] hover:underline"
            >
              Next tip →
            </button>
            {speechSupported && (
              <button
                type="button"
                onClick={() => speakText(bubbleText, 'idle')}
                className="text-[11px] text-[#94A3B8] hover:text-[#22D3EE] ml-auto"
                title="Listen"
              >
                🔊 Listen
              </button>
            )}
            <button
              type="button"
              onClick={openChat}
              className="text-[11px] font-semibold text-white bg-[#2563EB]/80 hover:bg-[#2563EB] px-2 py-0.5 rounded-md"
            >
              Ask
            </button>
          </div>
        </div>
      )}

      {/* Floating Mascot Button */}
      <button
        type="button"
        onClick={() => (isOpen ? setIsOpen(false) : openChat())}
        aria-label={isOpen ? 'Close Byte AI Assistant' : 'Open Byte AI Assistant'}
        className="pointer-events-auto group relative w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full glass-panel border border-cyan-400/40 shadow-xl shadow-cyan-950/50 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
      >
        <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#2563EB]/20 to-[#22D3EE]/20 group-hover:from-[#2563EB]/30 group-hover:to-[#22D3EE]/30 transition-colors" />
        <MascotRobot mood={mood} size={56} />
      </button>
    </div>
  );
};
