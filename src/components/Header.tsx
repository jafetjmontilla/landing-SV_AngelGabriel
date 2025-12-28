"use client";

import { useState } from "react";
import Link from "next/link";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-blue-900 text-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo y Nombre */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="bg-white rounded-full p-2">
              <svg className="w-8 h-8 text-blue-900" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-xl">Servicios Generales</h1>
              <p className="text-sm text-blue-200">Angel Gabriel</p>
            </div>
          </Link>

          {/* Menu Desktop */}
          <div className="hidden md:flex space-x-6">
            <Link href="/" className="hover:text-blue-300 transition">
              Inicio
            </Link>
            <Link href="#servicios" className="hover:text-blue-300 transition">
              Servicios
            </Link>
            <Link href="/tarifas" className="hover:text-blue-300 transition">
              Tarifas
            </Link>
            <Link href="#contacto" className="hover:text-blue-300 transition">
              Contacto
            </Link>
            <Link href="/condiciones" className="hover:text-blue-300 transition">
              Condiciones
            </Link>
            <Link href="/privacidad" className="hover:text-blue-300 transition">
              Privacidad
            </Link>
          </div>

          {/* Botón Menu Mobile */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Menu Mobile */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2">
            <Link href="/" className="block py-2 hover:text-blue-300 transition">
              Inicio
            </Link>
            <Link href="#servicios" className="block py-2 hover:text-blue-300 transition">
              Servicios
            </Link>
            <Link href="/tarifas" className="block py-2 hover:text-blue-300 transition">
              Tarifas
            </Link>
            <Link href="#contacto" className="block py-2 hover:text-blue-300 transition">
              Contacto
            </Link>
            <Link href="/condiciones" className="block py-2 hover:text-blue-300 transition">
              Condiciones
            </Link>
            <Link href="/privacidad" className="block py-2 hover:text-blue-300 transition">
              Privacidad
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};


