import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, User, Bot } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'bot';
  text: string;
}

export default function FadeAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      type: 'bot',
      text: 'Welcome to Urban Fade. I am Fade AI, your personal grooming concierge. How can I assist you today?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const generateResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('price') || lowerQuery.includes('cost') || lowerQuery.includes('how much')) {
      return "Our premium services include:\n• Classic Haircut - $25\n• Skin Fade - $30\n• Beard Trim - $18\n• Hot Towel Shave - $20\nWould you like to book one of these?";
    }
    if (lowerQuery.includes('hour') || lowerQuery.includes('open') || lowerQuery.includes('time')) {
      return "We are open:\n• Monday - Friday: 9AM – 8PM\n• Saturday: 9AM – 6PM\n• Sunday: 10AM – 4PM\nWhen would you like to come in?";
    }
    if (lowerQuery.includes('location') || lowerQuery.includes('where') || lowerQuery.includes('address')) {
      return "You can find us at 845 W Randolph St, Chicago, IL 60607, in the heart of the West Loop. We look forward to welcoming you.";
    }
    if (lowerQuery.includes('book') || lowerQuery.includes('appointment') || lowerQuery.includes('schedule')) {
      return "Excellent. To ensure the fastest booking experience, please use our WhatsApp reservation line: +92 3037700868 or click the green button in the bottom corner.";
    }
    if (lowerQuery.includes('barber') || lowerQuery.includes('team') || lowerQuery.includes('who')) {
      return "Our master craftsmen include:\n• James Carter (Master Barber)\n• Michael Brooks (Fade Specialist)\n• Daniel Smith (Beard Expert)\n• Ethan Walker (Senior Stylist)";
    }
    if (lowerQuery.includes('hi') || lowerQuery.includes('hello') || lowerQuery.includes('hey')) {
      return "Hello sir. How can Urban Fade elevate your style today?";
    }
    
    return "I'm here to help with pricing, hours, location, or our barbers. For specific booking requests, I recommend contacting our front desk directly via WhatsApp at +92 3037700868.";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      text: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      const responseText = generateResponse(userMessage.text);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        text: responseText
      };
      
      setIsTyping(false);
      setMessages(prev => [...prev, botMessage]);
    }, 1200);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`group flex items-center gap-2 px-4 py-3 bg-[#1a1a1a] border border-primary text-primary rounded-full shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all duration-300 z-50 ${isOpen ? 'hidden' : 'flex'}`}
      >
        <Sparkles className="w-5 h-5" />
        <span className="font-semibold text-sm tracking-wide">Fade AI</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 w-[350px] sm:w-[380px] h-[500px] bg-[#111111] border border-white/10 rounded-xl shadow-2xl flex flex-col overflow-hidden z-50"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-[#1a1a1a] to-black border-b border-primary/30 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-primary font-bold tracking-wide">Fade AI</h3>
                  <p className="text-[10px] text-white/50 uppercase tracking-widest">Digital Concierge</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/50 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1a1a1a] to-[#111111]">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex gap-3 ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-6 h-6 shrink-0 rounded-full flex items-center justify-center mt-1 ${
                    msg.type === 'bot' ? 'bg-primary/20 text-primary' : 'bg-white/10 text-white/70'
                  }`}>
                    {msg.type === 'bot' ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                  </div>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                    msg.type === 'user' 
                      ? 'bg-primary text-black font-medium rounded-tr-sm' 
                      : 'bg-[#1a1a1a] border border-white/10 text-white/90 rounded-tl-sm whitespace-pre-line'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-6 h-6 shrink-0 rounded-full bg-primary/20 text-primary flex items-center justify-center mt-1">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 bg-[#1a1a1a] border-t border-white/10">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about our services..."
                  className="w-full bg-[#111111] border border-white/10 rounded-full py-2.5 pl-4 pr-12 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50 transition-colors"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-black disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                >
                  <Send className="w-3.5 h-3.5 ml-0.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
