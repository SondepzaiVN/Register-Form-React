import RegisterForm from "./components/RegisterForm";

function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
        minWidth: "100vw",
      }}
    >
      <RegisterForm />
    </div>
  );
}
export default App;
