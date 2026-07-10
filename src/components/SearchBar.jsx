export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search..."
      value={value}
      onChange={onChange}
      className="border p-3 rounded-lg w-full mb-5"
    />
  );
}