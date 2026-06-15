import { useEffect, useRef, useState } from "react";
import ChatMessage from "./ChatMessage.jsx";
import LoadingSpinner from "./LoadingSpinner.jsx";

const ChatWindow = ({ disabled, loading, messages, onSendMessage }) => {
  const [question, setQuestion] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || disabled || loading) {
      return;
    }

    onSendMessage(trimmedQuestion);
    setQuestion("");
  };

  return (
    <section className="flex min-h-[660px] flex-1 flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-950 dark:text-white">Knowledge Chat</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {disabled ? "Awaiting transcript index" : "Connected to processed transcript"}
            </p>
          </div>
          <span className="rounded-md border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300">
            {messages.length} messages
          </span>
        </div>
      </div>

      <div className="flex-1 space-y-0 overflow-y-auto bg-slate-50 dark:bg-slate-950/60">
        {messages.length === 0 ? (
          <div className="flex h-full min-h-[430px] items-center justify-center px-6 text-center">
            <div className="max-w-md rounded-lg border border-dashed border-slate-300 bg-white px-6 py-8 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-base font-semibold text-slate-800 dark:text-slate-100">Conversation workspace</p>
              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Process a video to begin querying transcript context.
              </p>
            </div>
          </div>
        ) : (
          messages.map((message) => <ChatMessage key={message.id} message={message} />)
        )}

        {loading && (
          <div className="border-t border-slate-200 px-5 py-4 dark:border-slate-800">
            <div className="inline-flex rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <LoadingSpinner label="Assistant is answering" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            disabled={disabled || loading}
            placeholder={disabled ? "Process a YouTube video first" : "Ask a transcript question"}
            className="min-h-11 flex-1 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-slate-400 dark:focus:ring-slate-700 dark:disabled:bg-slate-800"
          />
          <button
            type="submit"
            disabled={disabled || loading || !question.trim()}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
          >
            {loading ? <LoadingSpinner size="sm" label="Sending message" /> : "Send"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default ChatWindow;
