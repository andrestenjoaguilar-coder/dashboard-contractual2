"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type Role = "admin" | "user" | null;

export default function Home() {
 const router = useRouter(); 
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const [role, setRole] = useState<Role>(null);
const [message, setMessage] = useState("");
const [showCreateUser, setShowCreateUser] = useState(false);
const [newUsername, setNewUsername] = useState("");
const [newPassword, setNewPassword] = useState("");
const [users, setUsers] = useState<{ username: string; password: string }[]>([]);

  const handleLogin = () => {
  if (username === "andres.tenjo" && password === "Juank2715") {
    
sessionStorage.setItem("userRole", "admin");
setRole("admin");
setMessage("Ingreso correcto como administrador.");

router.push("/crear-usuario");

return;
  }

  const foundUser = users.find(
    (u) => u.username === username && u.password === password
  );

  if (foundUser) {
setRole("user");
router.push("/dashboard");
return;
  }

  setRole(null);
  setMessage("Usuario o contraseña incorrectos.");
};

  const handleLogout = () => {
  setUsername("");
  setPassword("");
  setRole(null);
  setMessage("");
  setShowCreateUser(false);
  setNewUsername("");
  setNewPassword("");
};

const handleEnterMainPage = () => {
  router.push("/dashboard");
};

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-lg p-8">
        <h1 className="text-2xl font-semibold text-slate-800 text-center">
          Dashboard de Seguimiento Contractual
        </h1>

        <p className="text-sm text-slate-500 text-center mt-2">
          Creador: Andrés Tenjo
        </p>

        {role === null && (
          <div className="mt-8 space-y-4">
            <div>
              <label className="block text-sm text-slate-700 mb-1">
                Usuario
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-xl border border-slate-400 px-4 py-3 text-slate-800 placeholder-slate-500 outline-none focus:border-slate-600"
                placeholder="Ingresa tu usuario"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-700 mb-1">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-400 px-4 py-3 text-slate-800 placeholder-slate-500 outline-none focus:border-slate-600"
                placeholder="Ingresa tu contraseña"
              />
            </div>

            <button
              onClick={handleLogin}
              className="w-full rounded-xl bg-slate-800 text-white py-3 font-medium hover:bg-slate-700 transition"
            >
              Confirmar
            </button>
          </div>
        )}

        {role === "admin" && (
          <div className="mt-8 space-y-4">
            <div className="rounded-xl bg-slate-100 p-4 text-sm text-slate-700">
              Has ingresado como administrador.
            </div>

{showCreateUser && (
  <div className="mt-4 rounded-xl border border-slate-300 p-4 space-y-3">
    <p className="text-sm text-slate-700 font-medium">
      Crear nuevo usuario
    </p>

<input
  type="text"
  placeholder="Nuevo usuario"
  value={newUsername}
  onChange={(e) => setNewUsername(e.target.value)}
  className="w-full rounded-xl border border-slate-400 px-4 py-2 text-slate-800"
/>

<input
  type="password"
  placeholder="Contraseña"
  value={newPassword}
  onChange={(e) => setNewPassword(e.target.value)}
  className="w-full rounded-xl border border-slate-400 px-4 py-2 text-slate-800"
/>

<button
  onClick={() => {
    const exists = users.some((u) => u.username === newUsername);

    if (exists) {
      alert("Ese usuario ya existe");
      return;
    }

    if (!newUsername || !newPassword) {
      alert("Debes completar usuario y contraseña");
      return;
    }

    setUsers([...users, { username: newUsername, password: newPassword }]);

    alert("Usuario y contraseña creados correctamente");

    setNewUsername("");
    setNewPassword("");
  }}
  className="w-full rounded-xl bg-slate-800 text-white py-2 hover:bg-slate-700"
>
  Guardar usuario
</button>

<button
  onClick={() => setShowCreateUser(false)}
  className="w-full rounded-xl bg-slate-200 text-slate-800 py-2 hover:bg-slate-300"
>
  Cerrar formulario
</button>

  </div>
)}

            <button
              onClick={handleEnterMainPage}
              className="w-full rounded-xl bg-slate-800 text-white py-3 font-medium hover:bg-slate-700 transition"
            >
              Ingresar a la página principal
            </button>

            <button
  onClick={() => setShowCreateUser(true)}
  className="w-full rounded-xl bg-slate-200 text-slate-800 py-3 font-medium hover:bg-slate-300 transition"
>
  Agregar usuario
</button>

            <button
              onClick={handleLogout}
              className="w-full rounded-xl bg-red-600 text-white py-3 font-medium hover:bg-red-500 transition"
            >
              Salir
            </button>
          </div>
        )}

        {role === "user" && (
          <div className="mt-8 space-y-4">
            <div className="rounded-xl bg-slate-100 p-4 text-sm text-slate-700">
              Has ingresado como usuario regular.
            </div>

            <button
              onClick={handleEnterMainPage}
              className="w-full rounded-xl bg-slate-800 text-white py-3 font-medium hover:bg-slate-700 transition"
            >
              Ir a la página principal
            </button>

            <button
              onClick={handleLogout}
              className="w-full rounded-xl bg-red-600 text-white py-3 font-medium hover:bg-red-500 transition"
            >
              Salir
            </button>
          </div>
        )}

        {message && (
          <p className="mt-6 text-center text-sm text-slate-600">{message}</p>
        )}
      </div>
    </main>
  );
}