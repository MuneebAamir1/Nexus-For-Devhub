import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Home, Building2, CircleDollarSign, Users, MessageCircle, 
  Bell, FileText, Settings, HelpCircle, Calendar, Video, Phone, CreditCard
} from 'lucide-react';

interface SidebarItemProps {
  to: string;
  icon: React.ReactNode;
  text: string;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ to, icon, text }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => 
        `flex items-center py-2.5 px-4 rounded-lg transition-all duration-200 group ${
          isActive 
            ? 'bg-gold-400/10 text-gold-400 border-l-2 border-gold-400 shadow-[0_0_12px_rgba(212,168,83,0.08)]' 
            : 'text-[#5a5a73] hover:text-[#8b8ba3] hover:bg-[#12121a] border-l-2 border-transparent'
        }`
      }
    >
      <span className="mr-3 group-hover:text-gold-400/60 transition-colors">{icon}</span>
      <span className="text-sm font-medium">{text}</span>
    </NavLink>
  );
};

export const Sidebar: React.FC = () => {
  const { user } = useAuth();
  
  if (!user) return null;
  
  const entrepreneurItems = [
    { to: '/dashboard/entrepreneur', icon: <Home size={20} />, text: 'Dashboard' },
    { to: '/profile/entrepreneur/' + user.id, icon: <Building2 size={20} />, text: 'My Startup' },
    { to: '/investors', icon: <CircleDollarSign size={20} />, text: 'Find Investors' },
    { to: '/messages', icon: <MessageCircle size={20} />, text: 'Messages' },
    { to: '/meetings', icon: <Calendar size={20} />, text: 'Meetings' },
    { to: '/video-call', icon: <Video size={20} />, text: 'Video Call' },
    { to: '/audio-call', icon: <Phone size={20} />, text: 'Audio Call' },
    { to: '/notifications', icon: <Bell size={20} />, text: 'Notifications' },
    { to: '/documents', icon: <FileText size={20} />, text: 'Document Chamber' },
    { to: '/payments', icon: <CreditCard size={20} />, text: 'Payments' },
  ];
  
  const investorItems = [
    { to: '/dashboard/investor', icon: <Home size={20} />, text: 'Dashboard' },
    { to: '/profile/investor/' + user.id, icon: <CircleDollarSign size={20} />, text: 'My Portfolio' },
    { to: '/entrepreneurs', icon: <Users size={20} />, text: 'Find Startups' },
    { to: '/messages', icon: <MessageCircle size={20} />, text: 'Messages' },
    { to: '/meetings', icon: <Calendar size={20} />, text: 'Meetings' },
    { to: '/video-call', icon: <Video size={20} />, text: 'Video Call' },
    { to: '/audio-call', icon: <Phone size={20} />, text: 'Audio Call' },
    { to: '/notifications', icon: <Bell size={20} />, text: 'Notifications' },
    { to: '/documents', icon: <FileText size={20} />, text: 'Document Chamber' },
    { to: '/deals', icon: <FileText size={20} />, text: 'Deals' },
    { to: '/payments', icon: <CreditCard size={20} />, text: 'Payments' },
  ];
  
  const sidebarItems = user.role === 'entrepreneur' ? entrepreneurItems : investorItems;
  
  const commonItems = [
    { to: '/settings', icon: <Settings size={20} />, text: 'Settings' },
    { to: '/help', icon: <HelpCircle size={20} />, text: 'Help & Support' },
  ];
  
  return (
    <div className="w-64 bg-[#0a0a0f] h-full border-r border-[#2a2a3d] hidden md:block">
      <div className="h-full flex flex-col">
        <div className="flex-1 py-4 overflow-y-auto">
          <div className="px-3 space-y-1">
            {sidebarItems.map((item, index) => (
              <SidebarItem
                key={index}
                to={item.to}
                icon={item.icon}
                text={item.text}
              />
            ))}
          </div>
          
          <div className="mt-8 px-3">
            <h3 className="px-4 text-xs font-semibold text-[#3d3d56] uppercase tracking-wider">
              Settings
            </h3>
            <div className="mt-2 space-y-1">
              {commonItems.map((item, index) => (
                <SidebarItem
                  key={index}
                  to={item.to}
                  icon={item.icon}
                  text={item.text}
                />
              ))}
            </div>
          </div>
        </div>
        
        <div className="p-4 border-t border-[#2a2a3d]">
          <div className="bg-gold-400/5 border border-gold-400/10 rounded-xl p-4 mb-4">
            <p className="text-[10px] font-bold text-gold-400 uppercase tracking-wider mb-2">Storage Usage</p>
            <div className="w-full bg-[#1a1a2e] h-1.5 rounded-full overflow-hidden mb-2">
              <div className="bg-gradient-to-r from-gold-400 to-gold-600 h-full w-[72%]"></div>
            </div>
            <p className="text-[10px] text-[#5a5a73]">14.2 GB of 20 GB used</p>
          </div>
          
          <div className="bg-[#12121a] border border-[#2a2a3d] rounded-lg p-3">
            <p className="text-xs text-[#5a5a73]">Need assistance?</p>
            <h4 className="text-sm font-medium text-[#f0f0f5] mt-1">Contact Support</h4>
            <a 
              href="mailto:support@businessnexus.com" 
              className="mt-2 inline-flex items-center text-xs font-medium text-gold-400 hover:text-gold-300"
            >
              support@businessnexus.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};