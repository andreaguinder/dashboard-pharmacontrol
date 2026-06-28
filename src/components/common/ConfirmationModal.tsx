import { AlertTriangle } from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning';
}

export function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  variant = 'danger'
}: ConfirmationModalProps) {
  
  if (!isOpen) return null;

  const isDanger = variant === 'danger';
  const iconColor = isDanger ? 'text-rose-500' : 'text-amber-500';
  const iconBg = isDanger ? 'bg-rose-500/10 border-rose-500/20' : 'bg-amber-500/10 border-amber-500/20';
  const btnBg = isDanger ? 'bg-rose-500 hover:bg-rose-600 focus:ring-rose-500/20' : 'bg-amber-500 hover:bg-amber-600 focus:ring-amber-500/20';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs" onClick={onClose} />

      <div className="relative bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl w-full max-w-sm overflow-hidden shadow-xl z-10 p-5 animate-in fade-in zoom-in-95 duration-150">
        
        <div className="flex flex-col items-center text-center gap-4">

          <div className={`p-3 rounded-full border ${iconBg} ${iconColor}`}>
            <AlertTriangle className="w-6 h-6" />
          </div>

          <div>
            <h3 className="text-base font-bold text-[var(--text-primary)] tracking-tight">
              {title}
            </h3>
            <p className="text-xs text-[var(--text-secondary)] mt-2 leading-relaxed">
              {message}
            </p>
          </div>
        </div>


        <div className="flex gap-2.5 mt-5 border-t border-[var(--border-color)] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] border border-[var(--border-color)] hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`flex-1 px-4 py-2 text-xs font-semibold text-white ${btnBg} rounded-xl shadow-xs transition-all cursor-pointer`}
          >
            {confirmText}
          </button>
        </div>

      </div>
    </div>
  );
}