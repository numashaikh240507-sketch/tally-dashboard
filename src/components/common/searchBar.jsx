export default function SearchBar({
  value,
  onChange
}) {
  return (
    <input
      type="text"
      placeholder="Search..."
      value={value}
      onChange={onChange}
      style={{
        width: "300px",
        padding: "10px",
        marginBottom: "20px",
        borderRadius: "8px",
        border: "1px solid #C8E6C9"
      }}
    />
  );
}