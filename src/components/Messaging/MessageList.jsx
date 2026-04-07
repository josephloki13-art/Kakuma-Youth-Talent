// src/components/Messaging/MessageList.jsx
// Message list component for displaying chat messages
import React from 'react';
import { useAuth } from '../../context/AuthContext';

export const MessageList = ({ messages }) => {
  const { user } = useAuth();

  return (
    <div className="space-y-3">
      {messages.map((message, index) => {
        const isOwnMessage = message.senderId === user?.id;
        
        return (
          <div
            key={message.id || index}
            className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`
                max-w-[70%] p-3 rounded-lg shadow-sm
                ${isOwnMessage 
                  ? 'bg-[#B35656] text-white' 
                  : 'bg-[#BED4CB] text-gray-800'
                }
              `}
            >
              {/* Message Content */}
              <p className="text-sm">{message.content}</p>
              
              {/* Timestamp */}
              {message.timestamp && (
                <p className="text-xs mt-1 opacity-75">
                  {new Date(message.timestamp).toLocaleTimeString()}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};