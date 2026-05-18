const CategoryDistribution = ({ distribution }) => {
  const entries = Object.entries(distribution || {});
  const max = Math.max(...entries.map(([, value]) => value), 1);

  return (
    <div className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold text-ink">Category Distribution</h2>
      <div className="mt-4 space-y-3">
        {entries.length ? (
          entries.map(([category, value]) => (
            <div key={category}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">{category}</span>
                <span className="text-slate-500">{value}</span>
              </div>
              <div className="h-2 rounded bg-slate-100">
                <div className="h-2 rounded bg-mint" style={{ width: `${(value / max) * 100}%` }} />
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-slate-600">No category data yet.</p>
        )}
      </div>
    </div>
  );
};

export default CategoryDistribution;
