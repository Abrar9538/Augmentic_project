const StatCard = ({ label, value, tone = "slate" }) => {
  const tones = {
    slate: "border-slate-200 bg-white text-ink",
    mint: "border-teal-100 bg-teal-50 text-teal-900",
    coral: "border-red-100 bg-red-50 text-red-900",
    amber: "border-amber-100 bg-amber-50 text-amber-900"
  };

  return (
    <article className={`rounded-md border p-4 shadow-sm ${tones[tone]}`}>
      <p className="text-sm font-medium opacity-75">{label}</p>
      <p className="mt-2 text-3xl font-bold">{value}</p>
    </article>
  );
};

export default StatCard;
