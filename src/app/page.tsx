"use client";

import { FormEvent, useState } from "react";

type Producto = {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
};

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [productos, setProductos] = useState<Producto[]>([]);

  const agregarProducto = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const precioNumerico = Number(precio);
    if (!nombre.trim() || !descripcion.trim() || Number.isNaN(precioNumerico) || precioNumerico <= 0) {
      return;
    }

    const nuevoProducto: Producto = {
      id: Date.now(),
      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
      precio: precioNumerico,
    };

    setProductos((anterior) => [nuevoProducto, ...anterior]);
    setNombre("");
    setDescripcion("");
    setPrecio("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-100 via-yellow-50 to-emerald-100 p-6 text-emerald-950">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl flex-col rounded-2xl border border-emerald-200/70 bg-white/80 shadow-xl backdrop-blur-sm">
        <header className="border-b border-emerald-200/80 px-6 py-5">
          <h1 className="text-2xl font-bold md:text-3xl">Alta de productos</h1>
          <p className="mt-1 text-sm text-emerald-800">Registra productos y visualiza los que ya fueron capturados.</p>
        </header>

        <main className="grid flex-1 gap-5 p-5 md:grid-cols-2">
          <section className="rounded-xl border border-emerald-200 bg-lime-50/70 p-5">
            <h2 className="text-xl font-semibold">Formulario de alta</h2>
            <form className="mt-4 space-y-4" onSubmit={agregarProducto}>
              <div>
                <label htmlFor="nombre" className="mb-1 block text-sm font-medium">
                  Nombre del producto
                </label>
                <input
                  id="nombre"
                  type="text"
                  value={nombre}
                  onChange={(event) => setNombre(event.target.value)}
                  placeholder="Ej. Croquetas premium"
                  className="w-full rounded-lg border border-emerald-300 bg-white px-3 py-2 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                />
              </div>

              <div>
                <label htmlFor="descripcion" className="mb-1 block text-sm font-medium">
                  Detalles o descripci\u00f3n
                </label>
                <textarea
                  id="descripcion"
                  value={descripcion}
                  onChange={(event) => setDescripcion(event.target.value)}
                  placeholder="Describe el producto..."
                  rows={4}
                  className="w-full rounded-lg border border-emerald-300 bg-white px-3 py-2 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                />
              </div>

              <div>
                <label htmlFor="precio" className="mb-1 block text-sm font-medium">
                  Valor o precio
                </label>
                <input
                  id="precio"
                  type="number"
                  min="0"
                  step="0.01"
                  value={precio}
                  onChange={(event) => setPrecio(event.target.value)}
                  placeholder="Ej. 150.00"
                  className="w-full rounded-lg border border-emerald-300 bg-white px-3 py-2 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white transition hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-300 focus:outline-none"
              >
                Agregar producto
              </button>
            </form>
          </section>

          <section className="rounded-xl border border-yellow-300 bg-yellow-50/80 p-5">
            <h2 className="text-xl font-semibold">Productos registrados</h2>
            {productos.length === 0 ? (
              <p className="mt-4 rounded-lg border border-dashed border-yellow-400 bg-white/70 p-4 text-sm text-emerald-800">
                A\u00fan no hay productos dados de alta.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {productos.map((producto) => (
                  <li key={producto.id} className="rounded-lg border border-emerald-200 bg-white p-4 shadow-sm">
                    <h3 className="text-lg font-semibold text-emerald-900">{producto.nombre}</h3>
                    <p className="mt-1 text-sm text-emerald-800">{producto.descripcion}</p>
                    <p className="mt-3 font-bold text-emerald-700">${producto.precio.toFixed(2)}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </main>

        <footer className="border-t border-emerald-200/80 bg-gradient-to-r from-emerald-100/80 to-yellow-100/80 px-6 py-4 text-center text-sm font-medium text-emerald-900">
          Romero Leyva Jonathan Rafael - 6CPGM
        </footer>
      </div>
    </div>
  );
}
