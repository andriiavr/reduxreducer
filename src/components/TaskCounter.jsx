import { useSelector } from "react-redux";
import { selectTaskCount } from "../redux/selectors";

export const TaskCounter = () => {
  const {active, completed} = useSelector(selectTaskCount)

  return (
    <div>
        <p className="m-0">Active: {active}</p>
        <p className="m-0">Completed: {completed}</p>
    </div>
  )
};
