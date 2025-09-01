import React, { useState } from "react";
import { Home, Settings, Info, Menu, X } from "lucide-react";

function Sidebar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const menuItems = [
    { id: "home", label: "Home", icon: <Home size={20} /> },
    { id: "settings", label: "Settings", icon: <Settings size={20} /> },
    { id: "about", label: "About", icon: <Info size={20} /> },
  ];

  return (
    <div className="flex">
      {/* Sidebar */}
      <div
        className={`${
          isOpen ? "w-60" : "w-16"
        } bg-gray-900 text-white min-h-screen transition-all duration-300 flex flex-col`}
      >
        {/* Toggle button */}
        <button
          onClick={toggleSidebar}
          className="p-4 text-gray-300 hover:text-white focus:outline-none"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Navigation Items */}
        <nav className="flex-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 p-3 w-full text-left hover:bg-gray-700 ${
                activeTab === item.id ? "bg-gray-800" : ""
              }`}
            >
              {item.icon}
              {isOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

export default Sidebar;
