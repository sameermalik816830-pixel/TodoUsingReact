import { useEffect, useState } from "react"
import UserInput from "./TodoInput";
import UserList from "./TodoList";

export default function Todo() {
    const [list, setList] = useState([]);
    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("task")) || [];

        if (data.length > 0) setList(data);
    }, []);


    useEffect(() => {
        localStorage.setItem("task", JSON.stringify(list));
    }, [list])

    return (
        <div className="todo-wrapper">
            <div className="todo-header">
                <h1>My Tasks</h1>
                <p>Stay organized, stay productive</p>
            </div>
            <UserInput setList={setList}
                list={list}
            />
            <UserList
                setList={setList}
                list={list}
            />
        </div>
    )
}

