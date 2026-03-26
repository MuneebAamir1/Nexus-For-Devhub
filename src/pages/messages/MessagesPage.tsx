import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getConversationsForUser } from '../../data/messages';
import { ChatUserList } from '../../components/chat/ChatUserList';
// import { MessageCircle } from 'lucide-react';

export const MessagesPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  if (!user) return null;
  
  const conversations = getConversationsForUser(user.id);
  
  return (
    <div className="h-[calc(100vh-8rem)] bg-[#12121a] rounded-lg shadow-card-dark border border-[#2a2a3d] overflow-hidden animate-fade-in">
      {conversations.length > 0 ? (
        <ChatUserList conversations={conversations} />
      ) : (
        <div className="h-full flex flex-col items-center justify-center p-8">
          <div className="bg-[#1a1a2e] p-6 rounded-full mb-4">
            {/* <MessageCircle size={32} className="text-[#3d3d56]" /> */}
          </div>
          <h2 className="text-xl font-medium text-[#f0f0f5]">No messages yet</h2>
          <p className="text-[#8b8ba3] text-center mt-2">
            Start connecting with entrepreneurs and investors to begin conversations
          </p>
        </div>
      )}
    </div>
  );
};