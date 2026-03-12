// components/RegisterForm.jsx
import { useState } from "react";
import InputGroup from "./InputGroup";

function RegisterForm() {
  // Khai báo các State cần thiết [cite: 98]
  const [user, setUser] = useState("");
  const [email, setEmail] = useState("");
  const [welcomeMsg, setWelcomeMsg] = useState(""); // State hiển thị lời chào trên UI

  // Logic kiểm tra điều kiện [cite: 74]
  const isUserValid = user.length > 6;
  const isEmailValid =
    email.endsWith("@gmail.com") && email.indexOf("@gmail.com") > 0;

  const handleRegister = () => {
    if (isUserValid && isEmailValid) {
      setWelcomeMsg(`🎉 Chào mừng thành viên mới: ${user}!`);
    } else {
      setWelcomeMsg("⚠️ Thông tin chưa chính xác, vui lòng kiểm tra lại.");
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        border: "1px solid #eee",
        borderRadius: "12px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        width: "350px",
        backgroundColor: "#fff",
      }}
    >
      <h2 style={{ color: "#007bff" }}>Form Đăng ký</h2>

      <InputGroup
        label="Username"
        type="text"
        value={user}
        onChange={(e) => {
          setUser(e.target.value);
          setWelcomeMsg("");
        }}
        isValid={isUserValid}
        message={isUserValid ? "Username hợp lệ" : "Cần nhiều hơn 6 ký tự"}
      />

      <InputGroup
        label="Email"
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setWelcomeMsg("");
        }}
        isValid={isEmailValid}
        message={
          isEmailValid ? "Email hợp lệ" : "Cần đúng định dạng @gmail.com"
        }
      />

      <button
        onClick={handleRegister}
        disabled={!isUserValid || !isEmailValid}
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: !isUserValid || !isEmailValid ? "#ccc" : "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Đăng ký
      </button>

      {/* Hiển thị thông báo chào mừng trực tiếp trên giao diện  */}
      {welcomeMsg && (
        <p
          style={{
            marginTop: "20px",
            padding: "10px",
            backgroundColor:
              isUserValid && isEmailValid ? "#e6fffa" : "#fff5f5",
            color: isUserValid && isEmailValid ? "#2c7a7b" : "#c53030",
            borderRadius: "4px",
            fontWeight: "bold",
          }}
        >
          {welcomeMsg}
        </p>
      )}
    </div>
  );
}
export default RegisterForm;
