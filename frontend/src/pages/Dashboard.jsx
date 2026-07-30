function Dashboard() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-8">Good morning! 👋</h1>

      {/* Morning Briefing Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Current Cash */}
        <div className="card">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Current Cash</h3>
          <p className="text-3xl font-bold text-white">$0.00</p>
        </div>

        {/* Monthly Income */}
        <div className="card">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Monthly Income</h3>
          <p className="text-3xl font-bold text-emerald-500">$0.00</p>
        </div>

        {/* Monthly Expenses */}
        <div className="card">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Monthly Expenses</h3>
          <p className="text-3xl font-bold text-red-500">$0.00</p>
        </div>
      </div>

      {/* Action Required Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold text-white mb-4">Action Required</h2>
          <div className="space-y-3">
            <div className="p-3 bg-gray-800 rounded-lg">
              <p className="text-yellow-400 font-medium">0 Bills Due</p>
              <p className="text-sm text-gray-400">No bills due today</p>
            </div>
            <div className="p-3 bg-gray-800 rounded-lg">
              <p className="text-blue-400 font-medium">0 Tasks Due</p>
              <p className="text-sm text-gray-400">No tasks due today</p>
            </div>
            <div className="p-3 bg-gray-800 rounded-lg">
              <p className="text-purple-400 font-medium">0 Cash Advance Requests</p>
              <p className="text-sm text-gray-400">No pending requests</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-white mb-4">Recent Activity</h2>
          <div className="space-y-3">
            <div className="p-3 bg-gray-800 rounded-lg">
              <p className="text-gray-300 text-sm">No activity yet</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
