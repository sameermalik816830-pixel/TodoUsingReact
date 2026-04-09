import { useState } from "react";
import UserItem from "./TodoItem";
export default function TodoList({ list, setList }) {
    const [mode, setMode] = useState("read");
    let currentList = [];
    if (mode === "read") {
        currentList = [...list];
    }
    else if (mode === "completed") {
        currentList = list.filter(item => item.complete);
    }
    else if (mode === "pending") {
        currentList = list.filter(item => !item.complete);
    }

    function handleDelete(i) {
        const newList = list.filter((item, index) => i != index);
        setList(newList);
    }
    function handleComplete(i) {
        setList([
            ...list.slice(0, i),
            {
                task: list[i].task,
                complete: !list[i].complete,
                mode: list[i].mode
            },
            ...list.slice(i + 1)
        ])
    }

    function handleEdit(i) {
        setList([
            ...list.slice(0, i),
            {
                ...list[i],
                mode: list[i].mode === "read" ? "edit" : "read"
            },
            ...list.slice(i + 1)
        ])
    }


    return (
        <>
            <div className="filter-tabs">
                <button
                    onClick={
                        () => {
                            setMode("read");
                        }
                    }
                >All</button>
                <button onClick={
                    () => {
                        setMode("completed");
                    }
                }>Completed</button>
                <button
                    onClick={
                        () => {
                            setMode("pending");
                        }
                    }>Pending</button>
            </div>
            <div className="todo-list-section">
            <ul className="todo-list">
                {
                    currentList.map((item) => {
                        return <UserItem
                            item={item}
                            index={list.indexOf(item)}
                            onComplete={handleComplete}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            list={list}
                            setList={setList}
                        />
                    })
                }
            </ul>
           
                {currentList.length === 0 && <p>{mode==="read"?"No tasks added yet!":mode==="completed"?"No completed tasks!":"No pending tasks!"}</p>}
            </div>
            <div className="todo-stats">
                <div className="stat-card">
                    <span className="stat-label">Total tasks</span>
                    <span className="stat-value">{list.length}</span>
                </div>
                <div className="stat-card">
                    <span className="stat-label">Completed tasks</span>
                    <span className="stat-value">{list.filter(item => item.complete).length}</span>
                </div>
                <div className="stat-card">
                    <span className="stat-label">Pending tasks</span>
                    <span className="stat-value">{list.filter(item => !item.complete).length}</span>
                </div>
            </div>
        </>
    )


}