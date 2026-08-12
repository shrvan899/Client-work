import React, { useState, useRef, useEffect } from 'react';
import { X, Sparkles, Send, Bot, User, Utensils, RefreshCw, MessageSquare } from 'lucide-react';
import { AiChatMessage } from '../types';

interface AiConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookTable: () => void;
}

export const AiConciergeModal: React.FC<AiConciergeModalProps> = ({
  isOpen,
  onClose,
  onBookTable,
}) => {
  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'ai',
      text: "Namaste! I am your Maya AI Culinary Concierge. Ask me anything about our menu in Lalpur — whether you're looking for dish pairings, dietary suggestions, or a customized multi-course meal plan!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const quickPrompts = [
    "Suggest a 3-course veg dinner for 2 people",
    "What are Maya's top non-veg starters & kebabs?",
    "Suggest drink pairings for Tandoori Platter",
    "Show kids-friendly & mild options under ₹300",
  ];

  const handleSendMessage = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: AiChatMessage = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!queryText) setInputQuery('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/concierge', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: textToSend,
        }),
      });

      const data = await response.json();

      const aiReply: AiChatMessage = {
        id: 'ai-' + Date.now(),
        sender: 'ai',
        text: data.response || "We recommend trying our Malai Cheesy Truffle Broccoli, Butter Chicken, and Virgin Strawberry Daiquiri!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiReply]);
    } catch (err) {
      console.error("AI Concierge request error:", err);
      setMessages((prev) => [
        ...prev,
        {
          id: 'err-' + Date.now(),
          sender: 'ai',
          text: "I am having trouble connecting right now, but I highly recommend trying our Crispy Chicken Sushi, Malai Truffle Broccoli, and Butter Chicken!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0D2B26]/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fadeIn font-sans">
      <div className="relative w-full max-w-2xl bg-[#163832] border border-[#D4AF37] overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.25)] flex flex-col h-[85vh] sm:h-[650px]">
        
        {/* Modal Header */}
        <div className="bg-[#0D2B26] px-6 py-4 border-b border-[#D4AF37]/30 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#163832] border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shadow-lg">
              <Sparkles className="w-5 h-5 animate-pulse text-[#D4AF37]" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-light italic text-[#D4AF37]">
                Maya AI Culinary Concierge
              </h3>
              <p className="text-[11px] text-[#F3E9D2]/60 font-mono">Powered by Gemini AI • Ranchi Menu Expert</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#F3E9D2]/60 hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#0D2B26]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.sender === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-8 h-8 flex items-center justify-center shrink-0 text-xs font-bold ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#F3E9D2] text-[#0D2B26]'
                    : 'bg-[#163832] text-[#D4AF37] border border-[#D4AF37]/40'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[80%] p-4 text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#F3E9D2] text-[#0D2B26] font-medium shadow-md'
                    : 'bg-[#163832] border border-[#D4AF37]/30 text-[#F3E9D2] shadow-md'
                }`}
              >
                <div className="whitespace-pre-line">{msg.text}</div>
                <div
                  className={`text-[10px] mt-2 text-right ${
                    msg.sender === 'user' ? 'text-[#0D2B26]/70 font-mono' : 'text-[#F3E9D2]/40 font-mono'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#163832] text-[#D4AF37] border border-[#D4AF37]/40 flex items-center justify-center text-xs font-bold">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-[#163832] border border-[#D4AF37]/30 text-[#F3E9D2]/70 p-3 text-xs flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#D4AF37]" />
                <span>Crafting customized recommendations...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-3 bg-[#163832] border-t border-[#D4AF37]/20 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
          <span className="text-[10px] text-[#F3E9D2]/50 uppercase tracking-widest shrink-0 font-mono">
            Quick Ask:
          </span>
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleSendMessage(prompt)}
              className="px-3 py-1.5 bg-[#0D2B26] border border-[#D4AF37]/30 text-[#D4AF37] hover:border-[#D4AF37] text-[11px] whitespace-nowrap transition-colors cursor-pointer shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-[#0D2B26] border-t border-[#D4AF37]/25 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask about dishes, pairings, spice levels..."
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              className="flex-1 bg-[#163832] border border-[#D4AF37]/30 px-5 py-3 text-xs sm:text-sm text-[#F3E9D2] placeholder-[#F3E9D2]/40 focus:outline-none focus:border-[#D4AF37]"
            />
            <button
              type="submit"
              disabled={!inputQuery.trim() || isLoading}
              className="p-3 bg-gradient-to-r from-[#D4AF37] via-[#F3E9D2] to-[#C5A059] text-[#0D2B26] font-bold disabled:opacity-50 hover:brightness-110 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-2 flex items-center justify-between text-[11px] text-[#F3E9D2]/50 font-mono">
            <span>Maya Multicuisine • Lalpur, Ranchi</span>
            <button
              onClick={() => {
                onClose();
                onBookTable();
              }}
              className="text-[#D4AF37] underline font-medium cursor-pointer hover:text-white"
            >
              Ready? Book Table Now →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
