"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage, getToolName } from "ai";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import remarkGfm from "remark-gfm";

// Subagent data event helpers
const SUBAGENT_DATA_EVENT_TYPE = "data-subagent-stream";

interface SubAgentDataEvent {
  type: typeof SUBAGENT_DATA_EVENT_TYPE;
  // No id field - each delta is a separate part
  data: {
    subAgentName: string;
    subAgentId?: string;
    originalType: string;
    delta?: string;
    text?: string;
    [key: string]: string | undefined;
  };
}

interface ToolCallData {
  toolCallId: string;
  state?: string;
  input?: unknown;
  output?: unknown;
  result?: unknown;
  args?: unknown;
  type: `tool-${string}`;
}

function isSubAgentDataEvent(part: unknown): part is SubAgentDataEvent {
  return part !== null && typeof part === 'object' && 'type' in part && part.type === SUBAGENT_DATA_EVENT_TYPE;
}

// Markdown renderer component with syntax highlighting
const MarkdownRenderer = ({ content, className = "" }: { content: string; className?: string }) => {
  return (
    <div className={`prose prose-invert max-w-none ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || "");
            const isInline = !match;

            return !isInline ? (
              <SyntaxHighlighter
                style={oneDark}
                language={match[1]}
                PreTag="div"
                className="rounded-lg my-3 shadow-md border border-gray-600/50"
              >
                {String(children).replace(/\n$/, "")}
              </SyntaxHighlighter>
            ) : (
              <code
                className={`${className} bg-white/10 text-gray-100 px-2 py-1 rounded-md text-sm font-mono border border-white/10`}
                {...props}
              >
                {children}
              </code>
            );
          },
          // Enhanced styling for markdown elements
          h1: ({ children }) => (
            <h1 className="text-2xl font-bold text-white mb-4 mt-6 first:mt-0 border-b border-gray-500 pb-3 tracking-tight">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-xl font-semibold text-gray-100 mb-3 mt-5 first:mt-0 border-b border-gray-600 pb-2 tracking-tight">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-lg font-semibold text-gray-200 mb-2 mt-4 first:mt-0 tracking-tight">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="text-gray-300 mb-3 leading-relaxed">
              {children}
            </p>
          ),
          ul: ({ children }) => (
            <ul className="text-gray-300 mb-3 ml-4 list-disc space-y-1">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="text-gray-300 mb-3 ml-4 list-decimal space-y-1">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="text-gray-300">
              {children}
            </li>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-blue-400/60 pl-4 py-3 mb-4 bg-gray-800/30 italic text-gray-300 rounded-r-lg">
              {children}
            </blockquote>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-white">
              {children}
            </strong>
          ),
          em: ({ children }) => (
            <em className="italic text-gray-200">
              {children}
            </em>
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto mb-4">
              <table className="min-w-full border-collapse border border-gray-500/30 rounded-lg overflow-hidden">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border border-gray-500/30 px-4 py-3 bg-gray-700/50 text-left text-gray-100 font-semibold">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-gray-500/30 px-4 py-3 text-gray-300 hover:bg-gray-800/30 transition-colors">
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export function CalculatorChat() {
  const [input, setInput] = useState("");
  const [chatKey, setChatKey] = useState(0);
  const [initialMessages, setInitialMessages] = useState<UIMessage[]>([]);

  // Load messages from storage on mount
  useEffect(() => {
    const loadMessages = async () => {
      try {
        const response = await fetch("/api/messages?conversationId=1&userId=1");
        if (response.ok) {
          const { data } = await response.json();
          if (data && data.length > 0) {
            setInitialMessages(data);
            setChatKey((prev) => prev + 1);
          }
        }
      } catch (error) {
        console.error("Failed to load messages:", error);
      }
    };
    loadMessages();
  }, []);

  const { messages, sendMessage, status, error } = useChat({
    id: `chat-${chatKey}`,
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
    messages: initialMessages,
    onError: () => {
      // Handle errors silently
    },
  });

  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  });

  // Helper to get agent display info with colors
  const getAgentInfo = (name: string) => {
    const agents: Record<
      string,
      { icon: string; displayName: string; color: string; bgColor: string }
    > = {
      UppercaseAgent: {
        icon: "🔠",
        displayName: "Uppercase Converter",
        color: "text-purple-400",
        bgColor: "bg-purple-900/20 border-purple-500/30",
      },
      WordCountAgent: {
        icon: "📊",
        displayName: "Word Counter",
        color: "text-green-400",
        bgColor: "bg-green-900/20 border-green-500/30",
      },
      StoryWriterAgent: {
        icon: "📝",
        displayName: "Story Writer",
        color: "text-blue-400",
        bgColor: "bg-blue-900/20 border-blue-500/30",
      },
    };

    return (
      agents[name] || {
        icon: "🤖",
        displayName: name || "Assistant",
        color: "text-gray-400",
        bgColor: "bg-gray-800/20 border-gray-600/30",
      }
    );
  };

  // Render message parts as a pure timeline
  const renderMessage = (message: UIMessage) => {
    const parts = message.parts || [];

    // Pre-process parts to aggregate consecutive subagent text-delta events
    const processedParts: unknown[] = [];
    let currentSubagentGroup: { subAgentName: string; text: string } | null = null;

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];

      if (isSubAgentDataEvent(part) && part.data.originalType === "text-delta" && part.data.delta) {
        // If this is a text-delta from a subagent
        if (currentSubagentGroup && currentSubagentGroup.subAgentName === part.data.subAgentName) {
          // Same subagent, accumulate text
          currentSubagentGroup.text += part.data.delta;
        } else {
          // Different subagent or first subagent
          if (currentSubagentGroup) {
            // Save the previous group
            processedParts.push({
              type: "aggregated-subagent-text",
              ...currentSubagentGroup,
            });
          }
          // Start new group
          currentSubagentGroup = {
            subAgentName: part.data.subAgentName,
            text: part.data.delta,
          };
        }
      } else {
        // Not a subagent text-delta
        if (currentSubagentGroup) {
          // Save any pending subagent group
          processedParts.push({
            type: "aggregated-subagent-text",
            ...currentSubagentGroup,
          });
          currentSubagentGroup = null;
        }
        // Add the non-subagent part
        processedParts.push(part);
      }
    }

    // Don't forget the last group if any
    if (currentSubagentGroup) {
      processedParts.push({
        type: "aggregated-subagent-text",
        ...currentSubagentGroup,
      });
    }

    return (
      <div className="space-y-2">
        {processedParts.map((part, index) => {
          // Type-safe part processing
          const typedPart = part as Record<string, unknown>;

          const partType = (typedPart as { type?: string })?.type;

          // Handle aggregated subagent text
          if (partType === "aggregated-subagent-text") {
            const aggregatedPart = part as { subAgentName?: string; text?: string };
            const agentInfo = getAgentInfo(aggregatedPart.subAgentName || '');
            return (
              <div
                key={`subagent-${index}`}
                className="ml-4"
              >
                <div className="flex items-start gap-2">
                  <span className="text-xs mt-1">{agentInfo.icon}</span>
                  <div className="flex-1">
                    <div className="text-xs text-gray-400 mb-1">{agentInfo.displayName}</div>
                    <MarkdownRenderer content={aggregatedPart.text || ''} className="mb-2" />
                  </div>
                </div>
              </div>
            );
          }

          // Check if this is a subagent data event (non text-delta ones)
          if (isSubAgentDataEvent(part)) {
            const { subAgentName, originalType, text } = part.data;

            // Handle other text events if needed
            if (originalType === "text" && text && text.trim()) {
              const agentInfo = getAgentInfo(subAgentName);
              return (
                <div
                  key={`subagent-${index}`}
                  className="ml-4"
                >
                  <div className="flex items-start gap-2">
                    <span className="text-xs mt-1">{agentInfo.icon}</span>
                    <div className="flex-1">
                      <div className="text-xs text-gray-400 mb-1">{agentInfo.displayName}</div>
                      <MarkdownRenderer content={text} className="mb-2" />
                    </div>
                  </div>
                </div>
              );
            }

            // Skip other subagent event types (text-start, text-end, etc.)
            return null;
          }

          // Step boundaries
          if (partType === "step-start") {
            return (
              <div
                key={`step-${
                  // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                  index
                }`}
                className="flex items-center gap-2 text-xs text-gray-500 my-2"
              >
                <div className="flex-1 h-px bg-gray-700" />
                <span>→ step</span>
                <div className="flex-1 h-px bg-gray-700" />
              </div>
            );
          }

          // Tool parts - check if this is a tool UI part from the original message system
          if (typedPart && typeof typedPart === "object" && "type" in typedPart && typeof typedPart.type === "string" && typedPart.type.startsWith("tool-")) {
            const toolPart = typedPart as unknown as ToolCallData;
            const toolName = getToolName(toolPart as unknown as Parameters<typeof getToolName>[0]);
            // Type-safe input/output extraction with proper typing
            const input: unknown = "input" in toolPart ? toolPart.input : "args" in toolPart ? toolPart.args : undefined;
            const output: unknown = "output" in toolPart ? toolPart.output : "result" in toolPart ? toolPart.result : undefined;
            const state = "state" in toolPart ? String(toolPart.state || '') : undefined;

            // Helper function to safely render unknown values and check if they exist
            const renderValue = (value: unknown): string | null => {
              if (value == null) return null;
              try {
                // Type-guard to ensure value is JSON-serializable
                if (typeof value !== 'function' && typeof value !== 'symbol') {
                  return JSON.stringify(value, null, 2);
                }
                return String(value);
              } catch {
                return String(value);
              }
            };

            const inputDisplay = renderValue(input);
            const outputDisplay = renderValue(output);

            return (
              <div
                key={`tool-${
                  // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                  index
                }`}
                className="ml-4 p-3 bg-gray-800/40 rounded-lg border border-gray-600/50 shadow-sm backdrop-blur-sm animate-fade-in"
              >
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <span>🔧</span>
                  <span className="font-mono">{toolName}</span>
                  {state && <span className="text-gray-500">({String(state)})</span>}
                </div>
                {inputDisplay && (
                  <details className="mt-1">
                    <summary className="text-xs text-blue-400 cursor-pointer">Input</summary>
                    <pre className="text-xs text-gray-300 mt-1 p-1 bg-black/20 rounded overflow-x-auto">
                      {inputDisplay}
                    </pre>
                  </details>
                )}
                {outputDisplay && (
                  <details className="mt-1">
                    <summary className="text-xs text-green-400 cursor-pointer">Output</summary>
                    <pre className="text-xs text-gray-300 mt-1 p-1 bg-black/20 rounded overflow-x-auto">
                      {outputDisplay}
                    </pre>
                  </details>
                )}
              </div>
            );
          }

          // Text parts
          if (typedPart && typeof typedPart === "object" && "type" in typedPart && typedPart.type === "text") {
            // Safe check for text property
            if ("text" in typedPart && typeof (typedPart as { text?: unknown }).text === "string") {
              const textPart = typedPart as { text?: string };
              const text = textPart.text;
              if (text?.trim()) {
                return (
                  <MarkdownRenderer
                    key={`text-${index}`}
                    content={text}
                    className="mb-3"
                  />
                );
              }
            }
          }

          return null;
        })}
      </div>
    );
  };

  return (
    <div className="bg-neutral-900 border border-white/5 rounded-2xl shadow-2xl backdrop-blur-sm overflow-hidden max-w-5xl mx-auto ring-1 ring-white/5 hover-lift">

      {/* Chat Messages */}
      <div ref={messagesContainerRef} className="p-8 max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
        <div className="space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-md lg:max-w-2xl px-5 py-3 rounded-2xl transition-all duration-200 hover:scale-[1.01] ${
                  message.role === "user"
                    ? "bg-gradient-to-b from-neutral-900 to-neutral-950 text-white shadow-md"
                    : "bg-gradient-to-b from-neutral-900 to-neutral-950 text-gray-200 border border-white/10 shadow-sm backdrop-blur-sm"
                }`}
              >
                <div className="text-sm">
                  {message.role === "assistant" && (
                    <div className="flex items-center mb-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mr-3 shadow-sm" />
                      <span className="text-sm text-gray-300 font-medium">Assistant</span>
                    </div>
                  )}
                  {message.role === "user" ? (
                    <div className="whitespace-pre-wrap">
                      {(() => {
                        const filtered = message.parts?.filter((part) => {
                          const isValid = part && typeof part === "object" && part.type === "text";
                          return isValid;
                        });

                        const texts = filtered?.map((part) => {
                          if ("text" in part && typeof part.text === "string") {
                            return part.text;
                          }
                          return "";
                        });

                        return texts?.join("");
                      })()}
                    </div>
                  ) : (
                    renderMessage(message)
                  )}
                </div>
              </div>
            </div>
          ))}
          {error && <div className="text-red-400">An error occurred: {error.message}</div>}
        </div>
      </div>

      {/* Input Form */}
      <div className="border-t border-gray-600/30 p-6 bg-zinc-100 dark:bg-zinc-900">
        {/* Prompt Suggestions */}
        <div className="mb-6">
          <h3 className="text-base font-semibold text-gray-200 mb-3">Market Research Prompts</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              "Research the market for a new payment processing startup",
              "Analyze competitors in the healthcare technology space",
              "What are the current trends in e-commerce and retail?",
              "Research target market for a SaaS productivity tool",
              "Generate a market report for the AI industry",
              "Analyze the competitive landscape in cybersecurity",
              "Research demographics for millennials in fintech",
              "What are the growth opportunities in edtech?",
            ].map((prompt, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setInput(prompt)}
                className="text-left px-4 py-3 text-sm bg-gradient-to-b from-neutral-900 to-neutral-950 hover:from-neutral-800 hover:to-neutral-900 border border-gray-600/50 hover:border-gray-500/60 text-gray-200 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/50 hover:shadow-md active:scale-[0.98]"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (input.trim()) {
              sendMessage({ text: input });
              setInput("");
            }
          }}
          className="flex space-x-3"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={status !== "ready"}
            placeholder="Enter your market research query..."
            className="flex-1 px-5 py-4 bg-gradient-to-b from-neutral-900 to-neutral-950 border border-gray-600/50 text-white rounded-xl focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/50 transition-all duration-200 shadow-sm hover:from-neutral-800 hover:to-neutral-900 focus:from-neutral-800 focus:to-neutral-900"
          />
          <button
            type="submit"
            disabled={status !== "ready"}
            className="bg-zinc-600/80 hover:bg-zinc-500/90 focus:ring-4 focus:ring-zinc-500/50 text-white font-medium rounded-xl px-8 py-4 transition-all duration-200 ease-in-out focus:outline-none disabled:opacity-70 disabled:cursor-not-allowed hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
