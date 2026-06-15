const ChatMessage = ({ message }) => {
  const isUser = message.role === "user";
  const label = isUser ? "You" : "Assistant";

  return (
    <div
      className={`border-t border-slate-200 px-5 py-4 dark:border-slate-800 ${
        isUser ? "bg-white dark:bg-slate-900" : "bg-slate-50 dark:bg-slate-950/70"
      }`}
    >
      <div className="mx-auto flex max-w-4xl gap-3">
        <div
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-xs font-bold ${
            isUser
              ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
              : "border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          }`}
        >
          {isUser ? "U" : "AI"}
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {label}
          </div>
          <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-800 dark:text-slate-100">
            {message.content}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
