import { Link } from 'react-router-dom';

function Sidebar() {
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: '📊' },
    { name: 'Income', path: '/income', icon: '💰' },
    { name: 'Expenses', path: '/expenses', icon: '💸' },
    { name: 'Bills', path: '/bills', icon: '📄' },
    { name: 'Staff', path: '/staff', icon: '👥' },
    { name: 'Tasks', path: '/tasks', icon: '✓' },
    { name: 'Reports', path: '/reports', icon: '📈' },
    { name: 'Notifications', path: '/notifications', icon: '🔔' },
    { name: 'Settings', path: '/settings', icon: '⚙️' },
  ];

  return (
    <aside className="w-64 bg-charcoal border-r border-gray-800 p-6 flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-emerald-500">ChynCore</h1>
        <p className="text-sm text-gray-400 mt-1">Business OS</p>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-emerald-500 transition-colors"
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="pt-6 border-t border-gray-800">
        <button className="w-full px-4 py-3 text-left rounded-lg text-gray-300 hover:bg-gray-800 transition-colors">
          👤 Profile
        </button>
        <button className="w-full px-4 py-3 text-left rounded-lg text-gray-300 hover:bg-red-500 hover:text-white transition-colors mt-2">
          🚪 Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
