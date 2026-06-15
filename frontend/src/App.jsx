import { useEffect, useMemo, useState } from "react";
import { processVideo, sendMessage } from "./api/client.js";
import ChatWindow from "./components/ChatWindow.jsx";
import VideoInput from "./components/VideoInput.jsx";

const createMessage = (role, content) => ({
  id: `${role}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
  role,
  content,
});

const App = () => {
  const [videoId, setVideoId] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [alert, setAlert] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return (
      localStorage.getItem("yt-rag-theme") === "dark" ||
      (!localStorage.getItem("yt-rag-theme") && window.matchMedia("(prefers-color-scheme: dark)").matches)
    );
  });

  const chatDisabled = useMemo(() => !videoId || isProcessing, [videoId, isProcessing]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("yt-rag-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const showAlert = (type, message) => {
    setAlert({ type, message });
  };

  const handleProcessVideo = async (url) => {
    setIsProcessing(true);
    setAlert(null);

    try {
      const data = await processVideo(url);
      setVideoId(data.video_id);
      setMessages([]);
      showAlert("success", "Video processed successfully. You can start chatting now.");
    } catch (error) {
      setVideoId("");
      showAlert("error", error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSendMessage = async (question) => {
    if (!videoId) {
      showAlert("error", "Please process a video before asking a question.");
      return;
    }

    setAlert(null);
    setIsChatLoading(true);
    setMessages((currentMessages) => [...currentMessages, createMessage("user", question)]);

    try {
      const data = await sendMessage(videoId, question);
      setMessages((currentMessages) => [
        ...currentMessages,
        createMessage("assistant", data.answer || "I could not generate an answer for that question."),
      ]);
    } catch (error) {
      setMessages((currentMessages) => [
        ...currentMessages,
        createMessage("assistant", "I hit an error while answering. Please try again."),
      ]);
      showAlert("error", error.message);
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 text-slate-950 transition dark:bg-slate-950 dark:text-white">
      <div className="flex min-h-screen flex-col">
        <header className="border-b border-slate-200 bg-white/95 px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/95 sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-slate-950 text-sm font-bold text-white dark:bg-white dark:text-slate-950">
                YR
              </div>
              <div>
                <h1 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
                  YouTube RAG Console
                </h1>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  Transcript Intelligence
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-xs font-semibold ${
                  videoId
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
                    : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${videoId ? "bg-emerald-500" : "bg-slate-400"}`} />
                {videoId ? "Video Ready" : "No Video"}
              </span>
              <button
                type="button"
                onClick={() => setDarkMode((currentValue) => !currentValue)}
                className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {darkMode ? "Light" : "Dark"}
              </button>
            </div>
          </div>
        </header>

        {alert && (
          <div
            className={`mx-auto mt-4 flex w-[calc(100%-2rem)] max-w-7xl items-start justify-between gap-4 rounded-lg border px-4 py-3 text-sm shadow-sm sm:w-[calc(100%-3rem)] ${
              alert.type === "error"
                ? "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200"
                : "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200"
            }`}
            role="alert"
          >
            <span>{alert.message}</span>
            <button
              type="button"
              onClick={() => setAlert(null)}
              className="shrink-0 rounded-md px-2 font-semibold opacity-75 transition hover:opacity-100"
              aria-label="Dismiss alert"
            >
              x
            </button>
          </div>
        )}

        <div className="mx-auto grid w-full max-w-7xl flex-1 gap-4 px-4 py-4 sm:px-6 lg:grid-cols-[360px_minmax(0,1fr)]">
          <aside className="space-y-4">
            <VideoInput
              disabled={isChatLoading}
              isProcessed={Boolean(videoId)}
              isProcessing={isProcessing}
              onProcessVideo={handleProcessVideo}
            />

            <section className="rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="border-b border-slate-200 px-4 py-3 dark:border-slate-800">
                <h2 className="text-sm font-semibold text-slate-950 dark:text-white">Session Overview</h2>
              </div>
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-sm text-slate-500 dark:text-slate-400">Index status</span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {isProcessing ? "Processing" : videoId ? "Ready" : "Waiting"}
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-sm text-slate-500 dark:text-slate-400">Messages</span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">{messages.length}</span>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-sm text-slate-500 dark:text-slate-400">API target</span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">Local</span>
                </div>
              </div>
            </section>
          </aside>

          <ChatWindow disabled={chatDisabled} loading={isChatLoading} messages={messages} onSendMessage={handleSendMessage} />
        </div>
      </div>
    </main>
  );
};

export default App;
