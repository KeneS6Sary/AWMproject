import React from "react";
import { Users, Calendar, FileText } from "lucide-react";
import "./Sidebar.css";

const menuItems = [
    {
        id: "directions",
        label: "Создание направлений",
        icon: <Users size={18} />,
    },
    {
        id: "topics",
        label: "Добавление темы",
        icon: <Calendar size={18} />,
    },
    {
        id: "supervisors",
        label: "Мои студенты",
        icon: <FileText size={18} />,
    },
];

export default function Sidebar({ activePage, onPageChange }) {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">ПАНЕЛЬ УПРАВЛЕНИЯ</div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        className={`sidebar-item ${activePage === item.id ? "active" : ""}`}
                        onClick={() => onPageChange(item.id)}
                    >
            <span className={`sidebar-icon ${activePage === item.id ? "icon-active" : ""}`}>
              {item.icon}
            </span>
                        <span className="sidebar-label">{item.label}</span>
                    </button>
                ))}
            </nav>
        </aside>
    );
}
