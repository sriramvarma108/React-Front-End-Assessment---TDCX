import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import TdcxInput from "../components/commonComponents/TdcxInput.jsx";
import TdcxButton from "../components/commonComponents/TdcxButton.jsx";
import TdcxCard from "../components/commonComponents/TdcxCard.jsx";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [id, setId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim() === "" && id.trim() === "") return;
    login(id, username);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <TdcxCard customClass="w-[296px]">
        <form onSubmit={handleSubmit}>
          <h1 className="text-xl text-textPrimary font-primary font-medium mb-6 text-left">
            Login
          </h1>
          <div className="flex flex-col gap-3 ">
            <TdcxInput
              type="text"
              placeholder="Id"
              value={id}
              onChange={setId}
            />
            <TdcxInput
              type="text"
              placeholder="Name"
              value={username}
              onChange={setUsername}
            />
            <TdcxButton type="submit" text="Login" />
          </div>
        </form>
      </TdcxCard>
    </div>
  );
}
