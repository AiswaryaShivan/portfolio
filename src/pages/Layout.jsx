import React, { useState } from "react";

function Layout() {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Experience", id: "experience" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 h-16 w-full bg-white shadow-md z-50">
      <div className="max-w-6xl mx-auto h-full flex items-center justify-between p-4">

        
       
        <div className="hidden md:flex gap-8 absolute left-1/2 -translate-x-1/2">
          {menuItems.map((m) => (
            <a
              key={m.id}
              href={`#${m.id}`}
              className="hover:text-blue-600 font-medium"
            >
              {m.label}
            </a>
          ))}
        </div>

       
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✖" : "☰"}
        </button>
      </div>

     
      {open && (
        <div className="md:hidden bg-white flex flex-col gap-4 px-6 pb-4 shadow">
          {menuItems.map((m) => (
            <a
              key={m.id}
              href={`#${m.id}`}
              className="hover:text-blue-600 text-lg"
              onClick={() => setOpen(false)}
            >
              {m.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Layout;
