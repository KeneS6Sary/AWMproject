import React, { useState } from "react";
import Header from "./components/Header/Header";
import Sidebar from "./components/Sidebar/Sidebar";

// наши страницы
import DirectionsPage from "./components/DirectionsPage/DirectionsPage";
import TopicsPage from "./components/TopicsPage/TopicsPage";
import SupervisorsPage from "./components/SupervisorsPage/SupervisorsPage";

function App() {
    const [activePage, setActivePage] = useState("directions");

    const renderPage = () => {
        switch (activePage) {
            case "directions":
                return <DirectionsPage />;
            case "topics":
                return <TopicsPage />;
            case "supervisors":
                return <SupervisorsPage />;
            default:
                return <h1>Страница не найдена</h1>;
        }
    };

    return (
        <div style={{ display: "flex", height: "100vh" }}>
            {/* Sidebar слева */}
            <Sidebar activePage={activePage} onPageChange={setActivePage} />

            {/* Основной блок справа */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <Header currentPage={activePage} />

                <main style={{ padding: "20px", overflowY: "auto" }}>
                    {renderPage()}
                </main>
            </div>
        </div>
    );
}

export default App;
