"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CrearUsuarioPage() {
  const router = useRouter();

  const [nuevoUsuario, setNuevoUsuario] = useState("");
  const [nuevaContrasena, setNuevaContrasena] = useState("");
  const [mensaje, setMensaje] = useState("");

  const guardarUsuario = () => {
    if (!nuevoUsuario || !nuevaContrasena) {
      setMensaje("Debes completar usuario y contraseña.");
      return;
    }

    const usuariosGuardados = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const existeUsuario = usuariosGuardados.some(
      (u: { usuario: string }) =>
        u.usuario.toLowerCase() === nuevoUsuario.toLowerCase()
    );

    if (existeUsuario) {
      setMensaje("Ese usuario ya existe.");
      return;
    }

    usuariosGuardados.push({
      usuario: nuevoUsuario,
      password: nuevaContrasena,
    });

    localStorage.setItem("users", JSON.stringify(usuariosGuardados));
    setMensaje("Usuario creado correctamente.");
    setNuevoUsuario("");
    setNuevaContrasena("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #ffffff 0%, #f1f5f9 40%, #e2e8f0 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif',
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "460px",
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "28px",
          padding: "34px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
        }}
      >
        <div style={{ marginBottom: "24px" }}>
          <p
            style={{
              margin: 0,
              color: "#64748b",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            Panel de administrador
          </p>

          <h1
            style={{
              margin: "8px 0 6px 0",
              color: "#111827",
              fontSize: "32px",
              fontWeight: 700,
            }}
          >
            Crear usuario
          </h1>

          <p
            style={{
              margin: 0,
              color: "#475569",
              fontSize: "15px",
            }}
          >
            Registra un nuevo usuario con una interfaz limpia y legible.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                color: "#1e293b",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              Usuario
            </label>

            <input
              type="text"
              placeholder="Escribe el nombre de usuario"
              value={nuevoUsuario}
              onChange={(e) => setNuevoUsuario(e.target.value)}
              style={{
                width: "100%",
                padding: "14px 16px",
                borderRadius: "16px",
                border: "1px solid #cbd5e1",
                background: "#f8fafc",
                color: "#0f172a",
                boxShadow: "inset 0 1px 2px rgba(0,0,0,0.05)",
                fontSize: "15px",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                color: "#1e293b",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              Contraseña
            </label>

            <input
              type="password"
              placeholder="Escribe la nueva contraseña"
              value={nuevaContrasena}
              onChange={(e) => setNuevaContrasena(e.target.value)}
              style={{
                width: "100%",
                padding: "14px 16px",
                borderRadius: "16px",
                border: "1px solid #cbd5e1",
                background: "#f8fafc",
                color: "#0f172a",
                boxShadow: "inset 0 1px 2px rgba(0,0,0,0.05)",
                fontSize: "15px",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            marginTop: "24px",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={guardarUsuario}
            style={{
              flex: 1,
              padding: "14px 18px",
              borderRadius: "16px",
              border: "none",
              background:
                "linear-gradient(135deg, #93c5fd 0%, #60a5fa 100%)",
              color: "#1e293b",
              fontSize: "15px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Guardar usuario
          </button>

          <button
            onClick={() => router.push("/dashboard")}
            style={{
              flex: 1,
              padding: "14px 18px",
              borderRadius: "16px",
              border: "1px solid #cbd5e1",
              background: "#f8fafc",
              color: "#1e293b",
              fontSize: "15px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Ir al dashboard
          </button>
        </div>

        {mensaje && (
          <div
            style={{
              marginTop: "18px",
              padding: "14px 16px",
              borderRadius: "14px",
              background: "#f1f5f9",
              border: "1px solid #e2e8f0",
              color: "#1e293b",
              fontSize: "14px",
            }}
          >
            {mensaje}
          </div>
        )}
      </div>
    </div>
  );
}