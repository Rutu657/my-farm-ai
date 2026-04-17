import { motion } from 'framer-motion';
import { MessageSquare, Search, Phone, Video, MoreVertical, Send, CheckCheck } from 'lucide-react';
import { useState } from 'react';

const mockChats = [
  { id: 1, name: 'Ramesh Singh (Buyer)', role: 'Verified Merchant', lastMessage: 'Is the Premium Soybean available immediately?', time: '10:42 AM', unread: 2, online: true, active: true },
  { id: 2, name: 'Priya Traders', role: 'Logistics Partner', lastMessage: 'Transport has been dispatched to your location.', time: 'Yesterday', unread: 0, online: false, active: false },
  { id: 3, name: 'AgriCorp Inc.', role: 'Institutional Buyer', lastMessage: 'We would like to negotiate for 500 tons of Wheat.', time: 'Mon', unread: 0, online: true, active: false },
];

const mockMessages = [
  { id: 1, type: 'sent', text: 'Hello Ramesh, yes I have 200kg of Premium Soybeans ready for dispatch.', time: '10:35 AM' },
  { id: 2, type: 'received', text: 'Great! What is the final price including delivery?', time: '10:38 AM' },
  { id: 3, type: 'sent', text: 'For the entire batch, it will be ₹4,850 per 100kg + standard transport fee.', time: '10:40 AM' },
  { id: 4, type: 'received', text: 'Is the Premium Soybean available immediately?', time: '10:42 AM' },
];

const Chats = () => {
  const [msgInput, setMsgInput] = useState('');

  return (
    <div className="min-h-screen bg-[#0A0F0D] text-emerald-50 min-w-0 w-full overflow-hidden flex flex-col pt-0 md:pt-8 p-0 md:p-6 lg:p-10">
      <div className="flex-1 w-full max-w-[1600px] mx-auto bg-[#121A16] md:border border-emerald-900/30 md:rounded-3xl shadow-2xl flex overflow-hidden min-h-0">
        
        {/* Left Sidebar (Chat List) */}
        <div className="w-full md:w-96 border-r border-emerald-900/30 flex flex-col bg-[#050806]">
          <div className="p-6 border-b border-emerald-900/30">
            <h2 className="text-2xl font-black text-white flex items-center gap-2 mb-6">
              <MessageSquare className="w-6 h-6 text-emerald-500" /> Inbox
            </h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search conversations..." 
                className="w-full bg-[#121A16] border border-white/5 rounded-xl py-3 pl-10 pr-4 text-sm font-bold focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {mockChats.map((chat) => (
              <div key={chat.id} className={`p-4 border-b border-white/5 flex gap-4 cursor-pointer transition-colors ${chat.active ? 'bg-emerald-900/20 border-l-4 border-l-emerald-500' : 'hover:bg-white/5 border-l-4 border-l-transparent'}`}>
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 font-black border border-emerald-500/20">
                    {chat.name.charAt(0)}
                  </div>
                  {chat.online && <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#050806]"></div>}
                </div>
                <div className="flex-1 min-w-0">
                   <div className="flex justify-between items-start mb-1">
                     <h3 className="font-bold text-white truncate text-sm">{chat.name}</h3>
                     <span className="text-[10px] font-bold text-gray-500">{chat.time}</span>
                   </div>
                   <div className="flex justify-between items-end">
                     <p className={`text-xs truncate max-w-[180px] ${chat.unread > 0 ? 'text-white' : 'text-gray-500'}`}>{chat.lastMessage}</p>
                     {chat.unread > 0 && (
                       <span className="bg-emerald-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">{chat.unread}</span>
                     )}
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Area (Active Chat) */}
        <div className="hidden md:flex flex-1 flex-col bg-[#121A16]">
          {/* Header */}
          <div className="p-6 border-b border-emerald-900/30 flex justify-between items-center bg-[#0A0F0D]">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-500 font-black border border-emerald-500/50">
                 R
               </div>
               <div>
                 <h2 className="text-lg font-black text-white leading-none">Ramesh Singh (Buyer)</h2>
                 <span className="text-[10px] text-emerald-400 font-bold uppercase flex items-center gap-1 mt-1">
                   <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div> Online Now
                 </span>
               </div>
            </div>
            <div className="flex gap-4 text-gray-400">
               <button className="hover:text-emerald-400 transition-colors"><Phone className="w-5 h-5"/></button>
               <button className="hover:text-emerald-400 transition-colors"><Video className="w-5 h-5"/></button>
               <button className="hover:text-emerald-400 transition-colors"><MoreVertical className="w-5 h-5"/></button>
            </div>
          </div>

          {/* Message History */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="text-center"><span className="text-[10px] uppercase font-bold text-gray-600 bg-black/40 px-3 py-1 rounded-full">Today</span></div>
            
            {mockMessages.map((msg) => (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={msg.id} className={`flex ${msg.type === 'sent' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] rounded-2xl p-4 ${msg.type === 'sent' ? 'bg-emerald-600 text-white rounded-tr-none' : 'bg-[#1e2923] text-gray-200 border border-white/5 rounded-tl-none'}`}>
                  <p className="text-sm shadow-sm">{msg.text}</p>
                  <div className={`flex items-center gap-1 mt-2 text-[9px] font-bold ${msg.type === 'sent' ? 'text-emerald-200' : 'text-gray-500'}`}>
                    {msg.time} {msg.type === 'sent' && <CheckCheck className="w-3 h-3" />}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-6 bg-[#0A0F0D] border-t border-emerald-900/30">
            <div className="relative flex items-center gap-4">
              <input 
                type="text" 
                value={msgInput}
                onChange={(e) => setMsgInput(e.target.value)}
                placeholder="Secure message via My Farm network..." 
                className="flex-1 bg-[#121A16] border border-white/10 rounded-xl py-4 pl-6 pr-4 text-sm font-bold focus:outline-none focus:border-emerald-500/50 transition-colors text-white"
              />
              <button className="bg-emerald-600 hover:bg-emerald-500 text-white p-4 rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Chats;
