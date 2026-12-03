import { useDispatch } from "react-redux"
import { Button } from "./Button"
import { addTask, fetchTasks } from "../redux/operations"
import { FiRefreshCcw } from "react-icons/fi"

export const TaskForm = () => {
    const dispatch = useDispatch()

    const handleSubmit = e => {
        e.preventDefault()
        const form = e.target
        dispatch(addTask(form.elements.text.value))
        form.reset()
    }

    const handleRefresh = e => {
        dispatch(fetchTasks())
    }

    return (
        <form onSubmit={handleSubmit} className="flex gap-1">
            <input type="text" name="text" placeholder="Enter task text..." className="grow p-2 rounded outline-1 focus:outline-[#1976d2]"/>
            <Button type="submit">Add Task</Button>
            <Button type="button" onClick={handleRefresh} className="flex items-center justify-center"><FiRefreshCcw /></Button>
        </form>
    )
}