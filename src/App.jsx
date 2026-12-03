import { useDispatch } from "react-redux";
import { AppBar } from "./components/AppBar";
import { Layout } from "./components/Layout";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { fetchTasks } from "./redux/operations";
import { useEffect } from "react";

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchTasks());
  });
  
  return (
    <Layout>
      <AppBar />
      <TaskForm />
      <TaskList />
    </Layout>
  );
}

export default App;
