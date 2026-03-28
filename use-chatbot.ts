import { useState, useRef, useCallback } from 'react';

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
  sql?: string;
}

export interface UseChatbotReturn {
  messages: ChatMessage[];
  inputValue: string;
  isLoading: boolean;
  isOpen: boolean;
  messagesEndRef: React.RefObject<HTMLDivElement>;
  
  setInputValue: (value: string) => void;
  setIsOpen: (value: boolean) => void;
  sendMessage: (message: string) => Promise<void>;
  clearChat: () => void;
  toggleChat: () => void;
}

export const useChatbot = (apiBaseUrl: string = 'http://localhost:8000'): UseChatbotReturn => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const formatBotResponse = useCallback((data: any): string => {
    if (!data.results || data.results.length === 0) {
      return 'No records found in the database.';
    }

    const rows = data.results as Record<string, any>[];
    const columns = data.columns as string[];

    // Format as markdown table
    const tableHeader = columns.map((col) => col.replace(/_/g, ' ')).join(' | ');
    const separator = columns.map(() => '---').join(' | ');
    const tableRows = rows
      .slice(0, 5)
      .map((row) =>
        columns
          .map((col) => (row[col] === null ? '-' : String(row[col]).substring(0, 30)))
          .join(' | ')
      )
      .join('\n');

    const rowCount = rows.length;
    const summary = rowCount > 5 ? `\n\n*(Showing 5 of ${rowCount} results)*` : '';

    return `| ${tableHeader} |\n| ${separator} |\n| ${tableRows} |${summary}`;
  }, []);

  const sendMessage = useCallback(
    async (question: string) => {
      if (!question.trim()) return;

      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'user',
        content: question,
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
            question,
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
    },
    [apiBaseUrl, formatBotResponse]
  );

  const clearChat = useCallback(() => {
    setMessages([]);
    setInputValue('');
  }, []);

  const toggleChat = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return {
    messages,
    inputValue,
    isLoading,
    isOpen,
    messagesEndRef,
    setInputValue,
    setIsOpen,
    sendMessage,
    clearChat,
    toggleChat,
  };
};

export default useChatbot;
