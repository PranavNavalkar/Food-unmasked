import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles } from 'lucide-react';
import type { ProductAnalysis, ChatMessage } from '../types';
import { getFoodLabelAiReply } from '../services/aiChat';

interface AiChatDrawerProps {
  currentProduct?: ProductAnalysis | null;
}

export const AiChatDrawer: React.FC<AiChatDrawerProps> = ({ currentProduct }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Hello! I am **FoodLabel AI**, your nutritional and ingredient assistant. 

Ask me about ingredient safety, food additives (E-numbers), sugars, or allergen warnings. How can I help you today?`,
      timestamp: Date.now(),
      suggestions: [
        'What are common food additives?',
        'How is the health score calculated?',
        'What does Citric Acid (E330) do?',
      ],
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // If product changed, offer contextual prompt
  useEffect(() => {
    if (currentProduct) {
      setMessages((prev) => [
        ...prev,
        {
          id: `prod-${Date.now()}`,
          sender: 'assistant',
          text: `You just scanned **${currentProduct.productName}** (${currentProduct.healthScore?.label || 'Score: ' + currentProduct.healthScore?.score}). Would you like me to explain its additives or check your allergen profile?`,
          timestamp: Date.now(),
          suggestions: [
            `Explain the additives in this product`,
            `Are there high sugars or fats?`,
            `Check declared allergy matches`,
          ],
        },
      ]);
    }
  }, [currentProduct?.id]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend.trim(),
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const reply = await getFoodLabelAiReply(textToSend, currentProduct, messages);
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: reply.text,
        timestamp: Date.now(),
        suggestions: reply.suggestions,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'assistant',
          text: 'I could not process this question right now. Please try asking about an ingredient or food additive.',
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2.5 px-4 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-full shadow-soft-lg hover:shadow-soft-xl transition-all transform hover:-translate-y-0.5 active:scale-95"
          title="Open FoodLabel AI Assistant"
        >
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div className="text-left pr-1">
            <span className="block text-xs font-bold leading-tight">FactsScan AI</span>
            <span className="block text-[10px] text-brand-100 font-medium">Ask ingredient questions</span>
          </div>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 absolute -top-0.5 -right-0.5 border-2 border-white" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[360px] sm:w-[400px] h-[520px] bg-white rounded-3xl shadow-soft-xl border border-brand-200/80 flex flex-col overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="p-4 bg-[#FAFCFA] border-b border-brand-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-100 text-brand-500 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-extrabold text-sm text-brand-900">FactsScan AI</h3>
                  <span className="text-[9px] font-semibold text-brand-700 bg-brand-100 px-1.5 py-0.2 rounded">
                    Food Intelligence
                  </span>
                </div>
                <p className="text-[10px] text-brand-900/60">
                  {currentProduct ? `Inspecting: ${currentProduct.productName.slice(0, 22)}...` : 'Science-backed food guide'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full text-brand-900/50 hover:bg-brand-50 hover:text-brand-900 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Conversation Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`p-3.5 rounded-2xl max-w-[85%] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-brand-500 text-white rounded-br-sm shadow-soft-sm font-medium'
                      : 'bg-[#FAFCFA] text-brand-900 border border-brand-100 rounded-bl-sm space-y-1'
                  }`}
                >
                  <div className="whitespace-pre-line">{msg.text}</div>
                </div>

                {/* Quick suggestions if provided */}
                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5 max-w-[90%]">
                    {msg.suggestions.map((sug, sIdx) => (
                      <button
                        key={sIdx}
                        onClick={() => handleSendMessage(sug)}
                        className="px-2.5 py-1 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-700 text-[11px] font-medium border border-brand-200/60 transition-colors text-left"
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 p-3 bg-brand-50/60 rounded-2xl w-fit text-brand-900/70 text-xs">
                <Sparkles className="w-3.5 h-3.5 text-brand-500 animate-spin" />
                <span>Consulting food science database...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <div className="p-3 border-t border-brand-100 bg-[#FAFCFA]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about an ingredient or additive..."
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-brand-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs text-brand-900"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="p-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white transition-all shadow-soft shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
            <div className="text-[10px] text-center text-brand-900/40 mt-1.5">
              Verified food science data • Not medical advice
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
