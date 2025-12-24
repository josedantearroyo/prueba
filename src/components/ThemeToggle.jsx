import { useThemeStore } from '../store/useThemeStore';
import { Sun, Moon, Monitor } from 'lucide-react'; // Instala con: npm install lucide-react

export const ThemeToggle = () => {
  const { theme, setTheme } = useThemeStore();

  const options = [
    { id: 'light', icon: <Sun size={18} />, label: 'Claro' },
    { id: 'system', icon: <Monitor size={18} />, label: 'Sistema' },
    { id: 'dark', icon: <Moon size={18} />, label: 'Oscuro' },
  ];

  return (
    <div className="flex p-1 bg-gray-100 dark:bg-gray-800 rounded-lg border dark:border-gray-700">
      {options.map((opt) => (
        <button
          key={opt.id}
          aria-label={opt.label}
          onClick={() => setTheme(opt.id)}
          className={`flex items-center gap-2 px-3 py-1 rounded-md transition-all ${theme === opt.id
              ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
              : 'text-gray-500 hover:text-gray-800 dark:hover:text-gray-200'
            }`}
        >
          {opt.icon}
        </button>
      ))}
    </div>
  );
};