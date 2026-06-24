export default function ErrorMessage({ message }) {
  return (
    <div
      style={{
        background: "#FFEBEE",
        color: "#C62828",
        padding: "15px",
        borderRadius: "8px",
        marginBottom: "20px",
      }}
    >
      {message}
    </div>
  );
}