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
        <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
            {/* Header теперь сверху */}
            <Header currentPage={activePage} />

            {/* Основная часть: Sidebar слева, контент справа */}
            <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
                <Sidebar activePage={activePage} onPageChange={setActivePage} />

                <main
                    style={{
                        flex: 1,
                        padding: "20px",
                        overflowY: "auto",
                        backgroundColor: "#f9fafb",
                    }}
                >
                    {renderPage()}
                </main>
            </div>
        </div>
    );
}

export default App;
