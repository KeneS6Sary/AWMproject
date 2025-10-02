// src/components/Header/Header.jsx
import "./Header.css"
import { Home, ChevronRight, User, LogOut } from "lucide-react"

export default function Header({ currentPage = "directions" }) {
    const getPageTitle = (page) => {
        switch (page) {
            case "directions":
                return "Создание направлений"
            case "topics":
                return "Добавление темы"
            case "supervisors":
                return "Мои студенты"
            default:
                return "Научные руководители"
        }
    }

    return (
        <header className="header">
            <div className="header-container">
                {/* Breadcrumb Navigation */}
                <div className="breadcrumb">
                    <Home className="icon" />
                    <ChevronRight className="icon" />
                    <span>Панель управления</span>
                    <ChevronRight className="icon" />
                    <span>{getPageTitle(currentPage)}</span>
                </div>

                {/* Right side controls */}
                <div className="header-controls">
                    <div className="user-info">
                        <User className="icon" />
                        <div className="user-text">
                            <div>Иванов И.И.</div>
                            <div className="user-role">Научный Руководитель</div>
                        </div>
                    </div>

                    <button className="btn ghost">
                        <LogOut className="icon" />
                        Выход
                    </button>

                    <button className="btn outline">Рус</button>
                    <button className="btn ghost">Қаз</button>
                    <button className="btn ghost">Eng</button>
                </div>
            </div>
        </header>
    )
}
