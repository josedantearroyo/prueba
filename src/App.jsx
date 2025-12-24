
import { ThemeManager } from './components/ThemeManager';
import { ThemeToggle } from './components/ThemeToggle';
function App() {

  return (
    <>
      <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
        <ThemeManager />
        <nav className="p-4 flex justify-between items-center border-b dark:border-slate-800">
          <h1 className="text-xl font-bold">Modo Oscuro v4</h1>
          <ThemeToggle />
        </nav>
      </div>
    </>
  );
}

export default App;
