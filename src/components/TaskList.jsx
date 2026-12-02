import { useSelector } from "react-redux"
import { statusFilters } from "../redux/constants";
import { Task } from "./Task";
import { selectStatusFilter, selectTasks } from "../redux/selectors";

const getVisibleTasks = (tasks, statusFilter) => {
 switch (statusFilter) {
   case statusFilters.active:
     return tasks.filter(task => !task.completed);
   case statusFilters.completed:
     return tasks.filter(task => task.completed);
   default:
     return tasks;
 }
};

export const TaskList = () => {
    const tasks = useSelector(selectTasks)
    const statusFilter = useSelector(selectStatusFilter)
    const visibleTasks = getVisibleTasks(tasks, statusFilter)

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