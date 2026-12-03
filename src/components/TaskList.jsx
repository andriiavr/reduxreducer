import { useSelector } from "react-redux"
import { Task } from "./Task";
import { selectVisibleTasks } from "../redux/selectors";

export const TaskList = () => {
    const visibleTasks = useSelector(selectVisibleTasks)
    return (
        <ul className="m-0 p-0 list-none divide-y divide-[#2f2f37]">
            {visibleTasks.map(task => (
                <li key={task.id}>
                    <Task task={task} />
                </li>
            ))}
        </ul>
    )
}