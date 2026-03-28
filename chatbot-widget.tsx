'use client';

import React, { useState, useRef, useEffect, useContext } from 'react';
import { ThemeContext } from '@/app/context/ThemeContext';

interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
  sql?: string;
}

interface ChatbotWidgetProps {
  apiBaseUrl?: string;
  title?: string;
  placeholder?: string;
  position?: 'bottom-right' | 'bottom-left';
}

export const ChatbotWidget: React.FC<ChatbotWidgetProps> = ({
  apiBaseUrl = 'http://localhost:8000',
  title = 'InternHub Data Assistant',
  placeholder = 'Ask about interns, departments, or tasks...',
  position = 'bottom-right',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { isDark } = useContext(ThemeContext) || { isDark: false };

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch(`${apiBaseUrl}/api/v0/ask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: inputValue,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response from chatbot');
      }

      const data = await response.json();

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: formatBotResponse(data),
        timestamp: new Date(),
        sql: data.sql,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatBotResponse = (data: any): string => {
    if (!data.results || data.results.length === 0) {
      return 'No records found in the database.';
    }

    const rows = data.results as Record<string, any>[];
    const columns = data.columns as string[];

    // Format as markdown table
    const tableHeader = columns.map((col) => col.replace(/_/g, ' ')).join(' | ');
    const separator = columns.map(() => '---').join(' | ');
    const tableRows = rows
      .slice(0, 5) // Limit to first 5 rows for display
      .map((row) =>
        columns
          .map((col) => (row[col] === null ? '-' : String(row[col]).substring(0, 30)))
          .join(' | ')
      )
      .join('\n');

    const rowCount = rows.length;
    const summary = rowCount > 5 ? `\n\n*(Showing 5 of ${rowCount} results)*` : '';

    return `| ${tableHeader} |\n| ${separator} |\n| ${tableRows} |${summary}`;
  };

  const positionClasses = {
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
  };

  const bgClass = isDark ? 'bg-slate-900' : 'bg-white';
  const borderClass = isDark ? 'border-slate-800' : 'border-slate-200';
  const textClass = isDark ? 'text-slate-100' : 'text-slate-900';
  const mutedClass = isDark ? 'text-slate-400' : 'text-slate-500';
  const inputBgClass = isDark ? 'bg-slate-800' : 'bg-slate-50';

  return (
    <div className={`fixed ${positionClasses[position]} z-50`}>
      {/* Chat Widget Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className={`
            w-14 h-14 rounded-full shadow-lg
            bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700
            text-white flex items-center justify-center
            transition-all duration-200 transform hover:scale-110
            animate-fade-in-scale
          `}
          title="Open InternHub Chat"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className={`
            absolute ${position === 'bottom-right' ? 'right-0 bottom-0' : 'left-0 bottom-0'}
            w-96 h-[600px] rounded-2xl shadow-xl border
            ${bgClass} ${borderClass}
            flex flex-col overflow-hidden
            animate-slide-up
          `}
        >
          {/* Header */}
          <div
            className={`
              bg-gradient-to-r from-green-600 to-green-700
              text-white px-4 py-4 flex items-center justify-between
              rounded-t-2xl
            `}
          >
            <h3 className="font-semibold text-lg">{title}</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-green-800 rounded-full p-1 transition-colors"
              title="Close Chat"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Messages Container */}
          <div
            className={`
              flex-1 overflow-y-auto p-4 space-y-4
              ${isDark ? 'bg-slate-900' : 'bg-slate-50'}
            `}
          >
            {messages.length === 0 ? (
              <div className={`text-center py-8 ${mutedClass}`}>
                <p className="text-sm">
                  👋 Hi! Ask me anything about your interns, departments, or tasks.
                </p>
                <p className="text-xs mt-2">
                  Example: &quot;Show all active interns&quot;
                </p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`
                      max-w-xs px-4 py-3 rounded-2xl text-sm
                      ${
                        msg.role === 'user'
                          ? 'bg-green-600 text-white rounded-br-sm'
                          : `${isDark ? 'bg-slate-800' : 'bg-white'} ${textClass} border ${borderClass} rounded-bl-sm`
                      }
                      shadow-sm
                    `}
                  >
                    <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                    {msg.sql && (
                      <details className="mt-2 text-xs opacity-70">
                        <summary className="cursor-pointer">View SQL</summary>
                        <pre className="mt-1 bg-gray-900 text-gray-100 p-2 rounded text-xs overflow-x-auto">
                          {msg.sql}
                        </pre>
                      </details>
                    )}
                    <span className={`text-xs ${msg.role === 'user' ? 'text-green-100' : mutedClass} block mt-1`}>
                      {msg.timestamp.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>
              ))
            )}
            {isLoading && (
              <div className="flex justify-start">
                <div
                  className={`
                    ${isDark ? 'bg-slate-800' : 'bg-white'} ${textClass}
                    border ${borderClass} px-4 py-3 rounded-2xl rounded-bl-sm
                  `}
                >
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div
            className={`
              border-t ${borderClass}
              p-4 flex gap-2
              ${isDark ? 'bg-slate-900' : 'bg-white'}
            `}
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={placeholder}
              disabled={isLoading}
              className={`
                flex-1 px-4 py-2 rounded-xl border
                ${inputBgClass} ${borderClass} ${textClass}
                focus:outline-none focus:ring-2 focus:ring-green-600
                disabled:opacity-50
                transition-colors
              `}
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !inputValue.trim()}
              className={`
                px-4 py-2 rounded-xl bg-green-600 text-white
                hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed
                transition-colors flex items-center justify-center
              `}
            >
              {isLoading ? (
                <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatbotWidget;
