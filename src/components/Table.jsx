export default function Table({ children }) {
  return (
    <table className="w-full bg-white shadow rounded-xl overflow-hidden">
      {children}
    </table>
  );
}