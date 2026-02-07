export function ProgressBar({ current, total, color = "bg-blue-600" }: { current: number, total: number, color?: string }) {
  const percentage = Math.min(Math.max((current / total) * 100, 0), 100);
  return (
    <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
      <div 
        className={`h-full transition-all duration-1000 ease-out ${color}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
