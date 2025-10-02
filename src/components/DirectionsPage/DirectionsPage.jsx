import React, { useState } from "react";
import { Plus, BookOpen, Eye, Edit, Send } from "lucide-react";
import "./DirectionsPage.css";

const statusLabels = {
    draft: "Черновик",
    pending: "На рассмотрении",
    approved: "Утверждено",
    rejected: "Отклонено",
};

export default function DirectionsPage() {
    const [directions, setDirections] = useState([
        {
            id: "1",
            title: {
                ru: "Искусственный интеллект и машинное обучение",
            },
            description: {
                ru: "Исследование и разработка алгоритмов искусственного интеллекта",
            },
            status: "approved",
            createdAt: "2024-01-15T10:00:00Z",
        },
        {
            id: "2",
            title: {
                ru: "Веб-технологии и облачные вычисления",
            },
            description: {
                ru: "Изучение современных веб-технологий и облачных платформ",
            },
            status: "rejected",
            createdAt: "2024-01-20T14:30:00Z",
            rejectionReason:
                "Необходимо более детально описать область исследования и добавить конкретные технологии",
        },
    ]);

    const handleCreateDirection = () => {
        const newDirection = {
            id: Date.now().toString(),
            title: { ru: "Новое направление" },
            description: { ru: "Описание нового направления" },
            status: "draft",
            createdAt: new Date().toISOString(),
        };
        setDirections([...directions, newDirection]);
    };

    const handleSendForReview = (id) => {
        setDirections(
            directions.map((d) =>
                d.id === id ? { ...d, status: "pending" } : d
            )
        );
    };

    return (
        <div className="directions-page">
            {/* Header */}
            <div className="directions-header">
                <div className="directions-header-left">
                    <BookOpen className="icon" />
                    <div>
                        <h1>Мои направления</h1>
                        <p>Управление направлениями дипломных проектов и работ</p>
                    </div>
                </div>
                <button className="btn btn-primary" onClick={handleCreateDirection}>
                    <Plus className="icon" />
                    Создать направление
                </button>
            </div>

            {/* Directions List */}
            {directions.length === 0 ? (
                <div className="empty-card">
                    <BookOpen className="icon-lg" />
                    <h3>Направления не созданы</h3>
                    <p>Начните с создания первого направления для дипломных проектов</p>
                    <button className="btn btn-primary" onClick={handleCreateDirection}>
                        <Plus className="icon" />
                        Создать направление
                    </button>
                </div>
            ) : (
                <div className="directions-list">
                    {directions.map((direction) => (
                        <div key={direction.id} className="card">
                            <div className="card-header">
                                <div>
                                    <h4>{direction.title.ru}</h4>
                                    <p>{direction.description.ru}</p>
                                </div>
                                <span className={`badge ${direction.status}`}>
                  {statusLabels[direction.status]}
                </span>
                            </div>
                            <div className="card-footer">
                <span className="date">
                  Создано:{" "}
                    {new Date(direction.createdAt).toLocaleDateString("ru-RU")}
                </span>
                                <div className="actions">
                                    <button className="btn btn-outline">
                                        <Eye className="icon" /> Просмотр
                                    </button>
                                    {direction.status === "draft" && (
                                        <>
                                            <button className="btn btn-outline">
                                                <Edit className="icon" /> Редактировать
                                            </button>
                                            <button
                                                className="btn btn-primary"
                                                onClick={() => handleSendForReview(direction.id)}
                                            >
                                                <Send className="icon" /> Отправить на кафедру
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                            {direction.status === "rejected" && (
                                <div className="rejected-box">
                                    <p><strong>Отклонено:</strong></p>
                                    <p>{direction.rejectionReason}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
