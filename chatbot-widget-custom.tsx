'use client';

import { useContext } from 'react';
import { ThemeContext } from '@/app/context/ThemeContext';
import { useChatbot } from '@/hooks/use-chatbot';
import chatbotConfig from '@/lib/chatbot-config';

/**
 * Alternative ChatbotWidget using the useChatbot hook.
 * Use this if you want more control over the chatbot behavior.
 */
export const ChatbotWidgetCustom: React.FC = () => {
  const { isDark } = useContext(ThemeContext) || { isDark: false };
  const {
    messages,
    inputValue,
    isLoading,
    isOpen,
    messagesEndRef,
    setInputValue,
    setIsOpen,
    sendMessage,
    clearChat,
  } = useChatbot(chatbotConfig.apiBaseUrl);

  const handleSend = () => sendMessage(inputValue);

  const bgClass = isDark ? 'bg-slate-900' : 'bg-white';
  const borderClass = isDark ? 'border-slate-800' : 'border-slate-200';
  const textClass = isDark ? 'text-slate-100' : 'text-slate-900';
  const mutedClass = isDark ? 'text-slate-400' : 'text-slate-500';
  const inputBgClass = isDark ? 'bg-slate-800' : 'bg-slate-50';

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className={`
            w-14 h-14 rounded-full shadow-lg
            bg-green-600 hover:bg-green-700
            text-white flex items-center justify-center
            transition-all duration-200 transform hover:scale-110
            animate-fade-in-scale
          `}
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
            absolute right-0 bottom-0
            w-96 h-[600px] rounded-2xl shadow-xl border
            ${bgClass} ${borderClass}
            flex flex-col overflow-hidden
            animate-slide-up
          `}
        >
          {/* Header with Custom Actions */}
          <div
            className={`
              bg-gradient-to-r from-green-600 to-green-700
              text-white px-4 py-4 flex items-center justify-between
              rounded-t-2xl
            `}
          >
            <h3 className="font-semibold text-lg">{chatbotConfig.title}</h3>
            <div className="flex gap-2">
              {messages.length > 0 && (
                <button
                  onClick={clearChat}
                  className="text-white hover:bg-green-800 rounded-full p-1 transition-colors"
                  title="Clear Chat"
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
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              )}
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
          </div>

          {/* Messages */}
          <div
            className={`
              flex-1 overflow-y-auto p-4 space-y-4
              ${isDark ? 'bg-slate-900' : 'bg-slate-50'}
            `}
          >
            {messages.length === 0 ? (
              <div className={`text-center py-8 ${mutedClass}`}>
                <p className="text-sm">👋 Hi! Ask me anything about your data.</p>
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
                    <div
                      className="w-2 h-2 bg-green-600 rounded-full animate-bounce"
                      style={{ animationDelay: '0ms' }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-green-600 rounded-full animate-bounce"
                      style={{ animationDelay: '150ms' }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-green-600 rounded-full animate-bounce"
                      style={{ animationDelay: '300ms' }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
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
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={chatbotConfig.placeholder}
              disabled={isLoading}
              className={`
                flex-1 px-4 py-2 rounded-xl border
                ${inputBgClass} ${borderClass} ${textClass}
                focus:outline-none focus:ring-2 focus:ring-green-600
                disabled:opacity-50
              `}
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !inputValue.trim()}
              className={`
                px-4 py-2 rounded-xl bg-green-600 text-white
                hover:bg-green-700 disabled:opacity-50
              `}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatbotWidgetCustom;
