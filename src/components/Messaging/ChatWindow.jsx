// src/components/Messaging/ChatWindow.jsx
// Chat window component for real-time messaging
import React, { useState, useRef, useEffect } from 'react';
import { MessageList } from './MessageList';
import { Button } from '../Common/Button';
import { FaPaperPlane } from 'react-icons/fa';

export const ChatWindow = ({ recipient, messages, onSendMessage }) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (newMessage.trim()) {
      onSendMessage(newMessage);
      setNewMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-lg">
      {/* Chat Header */}
      <div className="bg-[#87B6BC] p-4 rounded-t-lg">
        <h3 className="text-white font-semibold">
          Chat with {recipient?.name || 'User'}
        </h3>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-96">
        <MessageList messages={messages} />
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex space-x-2">
          <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#87B6BC] resize-none"
            rows="2"
          />
          <Button
            onClick={handleSend}
            variant="primary"
            className="self-end"
          >
            <FaPaperPlane />
          </Button>
        </div>
      </div>
    </div>
  );
};