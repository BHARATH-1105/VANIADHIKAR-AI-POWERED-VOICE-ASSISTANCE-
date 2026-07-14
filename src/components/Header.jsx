export default function Header({ title }) {
  return (
    <div style={{
      padding: "15px 20px",
      fontSize: "20px",
      fontWeight: "600"
    }}>
      {title}
    </div>
  );
}