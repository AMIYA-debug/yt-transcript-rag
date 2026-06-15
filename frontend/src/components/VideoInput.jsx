import { useState } from "react";
import LoadingSpinner from "./LoadingSpinner.jsx";

const VideoInput = ({ disabled, isProcessed, isProcessing, onProcessVideo }) => {
  const [url, setUrl] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedUrl = url.trim();

    if (!trimmedUrl || disabled || isProcessing) {
      return;
    }

    onProcessVideo(trimmedUrl);
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-200 px-4 py-3 dark:border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-slate-950 dark:text-white">Video Source</h2>
          <span
            className={`rounded-md px-2 py-1 text-xs font-semibold ${
              isProcessed
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            {isProcessed ? "Processed" : "Pending"}
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 p-4">
        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            YouTube URL
          </span>
          <input
            type="url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://youtube.com/watch?v=..."
            disabled={disabled || isProcessing}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:cursor-not-allowed disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-slate-400 dark:focus:ring-slate-700 dark:disabled:bg-slate-800"
          />
        </label>

        <div className="space-y-3">
          <button
            type="submit"
            disabled={disabled || isProcessing || !url.trim()}
            className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
          >
            {isProcessing ? (
              <span className="inline-flex items-center gap-2">
                <LoadingSpinner size="sm" label="Processing video" />
                Processing
              </span>
            ) : (
              "Process Video"
            )}
          </button>

          {isProcessed && (
            <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
              Transcript index is ready.
            </p>
          )}
        </div>
      </form>
    </section>
  );
};

export default VideoInput;
