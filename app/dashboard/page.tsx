"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const menuItems = [
  "Perfil del usuario",
  "Generar proceso",
  "Borrador procesos generados",
  "Procesos activos",
  "Resumen de procesos",
  "Agregar usuario nuevo",
];

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedSection, setSelectedSection] = useState("Perfil del usuario");
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleString("es-CO", {
        dateStyle: "full",
        timeStyle: "medium",
      });
      setCurrentTime(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleSelectSection = (item: string) => {
    setSelectedSection(item);
    setSidebarOpen(false);
  };

  return (
    <main className="min-h-screen bg-[#f5f5f7] text-slate-800">
      <div className="flex min-h-screen">
        <aside
          className={`fixed left-0 top-0 z-20 h-full bg-white/90 backdrop-blur-xl border-r border-slate-200 shadow-sm transition-all duration-300 ${
            sidebarOpen ? "w-72" : "w-0 overflow-hidden"
          }`}
        >
          <div className="flex h-full flex-col p-5">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="text-lg font-semibold tracking-tight">
                  Dashboard
                </h1>
                <p className="text-sm text-slate-500">
                  Seguimiento contractual
                </p>
              </div>

              <button
                onClick={() => setSidebarOpen(false)}
                className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <nav className="flex flex-col gap-2">
              {menuItems
  .filter((item) => {
    // Solo mostramos "Agregar usuario nuevo" si es admin
    const isAdmin = true; // luego lo conectamos con el login real
    if (item === "Agregar usuario nuevo" && !isAdmin) return false;
    return true;
  })
  .map((item) => (
                <button
                  key={item}
                  onClick={() => handleSelectSection(item)}
                  className={`rounded-2xl px-4 py-3 text-left text-sm transition ${
                    selectedSection === item
                      ? "bg-slate-900 text-white"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>

<button
  onClick={() => {
    window.location.href = "/";
  }}
  className="mt-auto rounded-2xl bg-red-600 text-white py-3 text-sm hover:bg-red-500 transition"
>
  Cerrar sesión
</button>

          </div>
        </aside>

        <section
          className={`flex-1 transition-all duration-300 ${
            sidebarOpen ? "ml-72" : "ml-0"
          }`}
        >
          <div className="flex min-h-screen flex-col">
            <div className="flex items-center justify-between px-6 py-5">
              <button
                onClick={() => setSidebarOpen(true)}
                className="rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm hover:bg-slate-50"
              >
                ☰ Menú
              </button>

              <div className="text-right">
                <p className="text-sm text-slate-500">Fecha y hora actuales</p>
                <p className="text-sm font-medium text-slate-700">
                  {currentTime}
                </p>
              </div>
            </div>

            <div className="flex flex-1 items-center justify-center px-6">
              <div className="max-w-3xl text-center">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                  Dashboard de Seguimiento Contractual
                </p>

                <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900">
                  Bienvenido
                </h2>

                <p className="mt-4 text-lg leading-8 text-slate-600">
                  Has ingresado al panel principal. Por ahora estás visualizando
                  la sección:
                </p>

                <div className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-800 shadow-sm ring-1 ring-slate-200">
                  {selectedSection}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}