const Loader = ({ label = "Loading" }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-10">
    <div className="spinner" />
    <p className="text-sm text-slate-500">{label}...</p>
  </div>
);

export default Loader;
