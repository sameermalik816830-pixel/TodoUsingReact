

export default function TodoItem({ item, index, onComplete, onDelete, onEdit,list,setList }) {

    function handleChange(e){
        const newList = [...list];
        newList[index].task = e.target.value;
        setList(newList);
    }
    return (
        <li className="todo-item">
            <input type="checkbox"
                checked={item.complete}
                onChange={
                    () => { onComplete(index) }
                }
            />
            {
                item.mode === "read" ? (<span className={item.complete?"completed":""}>{item.task.length>40?item.task.slice(0,40)+"...":item.task}</span>) : (<input type="text"
                    value={item.task}
                    onChange={handleChange}
                    autoFocus
                />)
            }
            <button className="btn-edit" onClick={() => { onEdit(index) }}>{item.mode==="read"?"Edit":"Save"}</button>
            <button className="btn-delete" onClick={() => { onDelete(index) }}>Delete</button>
        </li>
    )
}