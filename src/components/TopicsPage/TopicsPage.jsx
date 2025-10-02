import React, { useState } from "react"
import "./TopicsPage.css"

const workTypeLabels = {
    diploma_project: "Дипломный проект",
    diploma_work: "Дипломная работа",
}

const statusLabels = {
    draft: "Черновик",
    pending: "На рассмотрении",
    approved: "Утверждено",
    rejected: "Отклонено",
}

const mockTopics = [
    {
        id: "1",
        directionTitle: "Искусственный интеллект и машинное обучение",
        title: "Алгоритмы машинного обучения",
        description: "Исследование и разработка алгоритмов машинного обучения для задач классификации",
        workType: "diploma_project",
        participantCount: 1,
        status: "approved",
        createdAt: "2024-01-15T10:00:00Z",
        approvedAt: "2024-01-20T14:30:00Z",
    },
    {
        id: "2",
        directionTitle: "Веб-разработка и информационные системы",
        title: "Разработка веб-приложений",
        description: "Создание современного веб-приложения с использованием React и Node.js",
        workType: "diploma_work",
        participantCount: 2,
        status: "rejected",
        createdAt: "2024-01-10T09:00:00Z",
        rejectedAt: "2024-01-18T16:45:00Z",
        rejectionReason: "Недостаточно детализированы технические требования",
    },
    {
        id: "3",
        directionTitle: "Кибербезопасность и защита информации",
        title: "Системы защиты информации",
        description: "Разработка системы мониторинга и защиты от кибератак",
        workType: "diploma_project",
        participantCount: 1,
        status: "pending",
        createdAt: "2024-01-25T11:15:00Z",
    },
]

export default function TopicsPage() {
    const [topics, setTopics] = useState(mockTopics)

    return (
        <div className="topics-page">
            <div className="topics-header">
                <div>
                    <h1 className="topics-title">Мои темы</h1>
                    <p className="topics-subtitle">Управление темами дипломных проектов и работ</p>
                </div>
                <button className="btn btn-primary">Создать тему</button>
            </div>

            <div className="topics-list">
                {topics.map((topic) => (
                    <div key={topic.id} className="topic-card">
                        <div className="topic-header">
                            <div>
                                <span className="badge">{topic.directionTitle}</span>
                                <span className="badge">{workTypeLabels[topic.workType]}</span>
                                <h2 className="topic-title">{topic.title}</h2>
                                <p className="topic-desc">{topic.description}</p>
                            </div>
                            <span className={`status status-${topic.status}`}>{statusLabels[topic.status]}</span>
                        </div>

                        <div className="topic-footer">
              <span>
                👥 {topic.participantCount === 1 ? "Индивидуальная" : `Командная (${topic.participantCount} чел.)`}
              </span>
                            <span>Создано: {new Date(topic.createdAt).toLocaleDateString("ru-RU")}</span>
                            {topic.approvedAt && <span>Утверждено: {new Date(topic.approvedAt).toLocaleDateString("ru-RU")}</span>}
                            {topic.rejectedAt && <span>Отклонено: {new Date(topic.rejectedAt).toLocaleDateString("ru-RU")}</span>}
                        </div>

                        {topic.status === "rejected" && topic.rejectionReason && (
                            <div className="rejection-box">
                                <p><b>Причина отклонения:</b></p>
                                <p>{topic.rejectionReason}</p>
                            </div>
                        )}

                        <div className="topic-actions">
                            <button className="btn btn-outline">Просмотр</button>
                            {topic.status === "draft" && (
                                <>
                                    <button className="btn btn-outline">Редактировать</button>
                                    <button className="btn btn-primary">Отправить</button>
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
