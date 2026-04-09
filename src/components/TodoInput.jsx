import { useState } from "react";

export default function TodoInput({ setList, list }) {
    const [userInput, setUserInput] = useState("");
    const [isError, setIsError] = useState(false);

    function handlerAdding() {
        if (userInput.trim() === "") {
            setIsError(true);
            return;
        }
        setList([
            ...list,
            {
                task: userInput,
                complete: false,
                mode: "read"
            }
        ])
        setIsError(false);
        setUserInput("");
    }

    return (
        <div className="todo-input-section">
            <div className="input-row">
                <input
                    value={userInput}
                    onChange={(e) => { setUserInput(e.target.value) }}
                />
                <button className="btn-add" onClick={handlerAdding}>Add task</button>
            </div>
            {isError && <p className="error-msg">Please enter your task</p>}
        </div>
    )
}