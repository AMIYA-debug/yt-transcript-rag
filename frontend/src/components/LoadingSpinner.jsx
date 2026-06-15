const LoadingSpinner = ({ size = "md", label = "Loading" }) => {
  const sizeClass = {
    sm: "h-4 w-4 border-2",
    md: "h-5 w-5 border-2",
    lg: "h-8 w-8 border-4",
  }[size];

  return (
    <span className="inline-flex items-center gap-2" role="status" aria-label={label}>
      <span
        className={`${sizeClass} animate-spin rounded-full border-slate-300 border-t-slate-900 dark:border-slate-600 dark:border-t-white`}
      />
      <span className="sr-only">{label}</span>
    </span>
  );
};

export default LoadingSpinner;
