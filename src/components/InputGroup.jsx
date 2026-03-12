// components/InputGroup.jsx
function InputGroup({ label, type, value, onChange, message, isValid }) {
  return (
    <div style={{ marginBottom: "15px", textAlign: "left" }}>
      <label
        style={{ display: "block", fontWeight: "bold", marginBottom: "5px" }}
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "4px",
          border:
            value === ""
              ? "1px solid #ccc"
              : isValid
                ? "2px solid green"
                : "2px solid red",
        }}
      />
      {/* Hiển thị thông báo ngay dưới ô input */}
      <p
        style={{
          color: isValid ? "green" : "red",
          fontSize: "12px",
          marginTop: "5px",
        }}
      >
        {message}
      </p>
    </div>
  );
}
export default InputGroup;
