import React from 'react';
import { Meeting } from '../../types';
import { Button } from '../ui/Button';
import { Check, X, Calendar as CalendarIcon, Clock, User } from 'lucide-react';
import { format } from 'date-fns';
import { findUserById } from '../../data/users';

interface MeetingRequestsProps {
  userId: string;
  requests: Meeting[];
  onAccept: (id: string) => void;
  onDecline: (id: string) => void;
}

export const MeetingRequests: React.FC<MeetingRequestsProps> = ({ 
  requests, 
  onAccept, 
  onDecline 
}) => {
  if (requests.length === 0) {
    return (
      <div className="bg-[#12121a] rounded-lg border border-[#2a2a3d] shadow-card-dark p-8 text-center text-[#5a5a73]">
        No pending meeting requests.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-[#f0f0f5] mb-4">Meeting Requests</h2>
      {requests.map((request) => {
        const requester = findUserById(request.requesterId);
        
        return (
          <div key={request.id} className="bg-[#12121a] rounded-lg border border-[#2a2a3d] shadow-card-dark p-4 sm:p-5 transition-all hover:shadow-card-hover">
            {/* User info */}
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-700">
                <User size={12} />
              </span>
              <span className="font-medium text-[#f0f0f5]">{requester?.name || 'Unknown User'}</span>
              <span className="text-xs text-[#5a5a73] bg-[#1a1a2e] px-2 py-0.5 rounded-full">
                {requester?.role || 'User'}
              </span>
            </div>

            {/* Meeting details */}
            <h3 className="text-base font-medium text-indigo-700 mt-2 mb-1">{request.title}</h3>
            <p className="text-sm text-[#8b8ba3] mb-3">{request.description}</p>

            <div className="flex flex-wrap items-center gap-3 text-sm text-[#5a5a73] mb-4">
              <div className="flex items-center gap-1.5 bg-[#0a0a0f] px-2.5 py-1 rounded-md border border-[#1a1a2e]">
                <CalendarIcon size={14} className="text-[#3d3d56]" />
                <span>{format(new Date(request.date), 'MMM d, yyyy')}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#0a0a0f] px-2.5 py-1 rounded-md border border-[#1a1a2e]">
                <Clock size={14} className="text-[#3d3d56]" />
                <span>{request.startTime} - {request.endTime}</span>
              </div>
            </div>

            {/* Action buttons — always at the bottom, inside the card */}
            <div className="flex gap-3 pt-3 border-t border-[#1a1a2e]">
              <Button 
                onClick={() => onAccept(request.id)}
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white"
                size="sm"
              >
                <Check size={16} /> Accept
              </Button>
              <Button 
                onClick={() => onDecline(request.id)}
                variant="outline"
                className="flex-1 flex items-center justify-center gap-2 text-[#d0d0dd] border-[#3d3d56] hover:bg-red-500/100/10 hover:text-red-300 hover:border-red-200"
                size="sm"
              >
                <X size={16} /> Decline
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
