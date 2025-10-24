import { storage } from "../utils/storage";

export default function Header({ onLogout }) {
  const userDetails = storage.get("user");
  const name = userDetails?.username || "Demo";
  return (
    <header className="bg-background shadow-default p-4 flex justify-between items-center">
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 rounded-full bg-componentBackground flex items-center justify-center text-white font-bold text-lg">
          {name ? name.charAt(0).toUpperCase() : ""}
        </div>
        <h1 className="text-textPrimary font-primary text-sm">{name}</h1>
      </div>

      <button
        onClick={onLogout}
        className="text-textPrimary font-primary text-sm"
      >
        Logout
      </button>
    </header>
  );
}
