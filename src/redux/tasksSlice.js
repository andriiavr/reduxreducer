// import { createSlice } from "@reduxjs/toolkit";
// import { nanoid } from "nanoid";

// const tasksInitialState = [
//   { id: 0, text: "Learn HTML and CSS", completed: true },
//   { id: 1, text: "Get good at JavaScript", completed: true },
//   { id: 2, text: "Master React", completed: false },
//   { id: 3, text: "Discover Redux", completed: false },
//   { id: 4, text: "Build amazing apps", completed: false },
// ];

// const tasksSlice = createSlice({
//   name: "tasks",
//   initialState: tasksInitialState,

//   reducers: {
//     addTask: {
//       prepare(text) {
//         return {
//           payload: {
//             id: nanoid(),
//             text,
//             completed: false,
//           },
//         };
//       },
//       reducer(state, action) {
//         console.log(action.payload);
//         state.push(action.payload);
//       },
//     },
//     deleteTask(state, action) {
//       return state.filter((task) => task.id !== action.payload);
//     },
//     toggleTask(state, action) {
//       return state.map((task) => {
//         if (task.id !== action.payload) {
//           return task;
//         }
//         return {
//           ...task,
//           completed: !task.completed,
//         };
//       });
//     },
//     toggleAll(state) {
//       return state.map((task) => ({ ...task, completed: true }));
//     },
//     deleteAllCompleted(state) {
//       return state.filter((task) => !task.completed);
//     },
//   },
// });
// console.log(tasksSlice);

// export const {
//   addTask,
//   deleteTask,
//   toggleTask,
//   toggleAll,
//   deleteAllCompleted,
// } = tasksSlice.actions;

// export const tasksReducer = tasksSlice.reducer;

import { createSlice, isAnyOf } from "@reduxjs/toolkit";
import { addTask, deleteTask, fetchTasks, toggleTask } from "./operations";

const actions = [
  addTask,
  deleteTask,
  fetchTasks,
  toggleTask,
];

const handlePending = (state) => {
  ((state.isLoading = true), (state.error = null));
};

const handleRejected = (state, action) => {
  ((state.isLoading = false), (state.error = action.payload));
};

const handleAddTask = (state, action) => {
  state.items.push(action.payload);
};

const handleFetchTasks = (state, action) => {
  state.items = action.payload;
};

const handleDeleteTask = (state, action) => {
  const id = state.items.findIndex((i) => i.id === action.payload);
  state.items.splice(id, 1);
};

const handleToggle = (state, action) => {
  const id = state.items.findIndex((i) => i.id === action.payload.id);
  state.items.splice(id, 1, action.payload);
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    items: [],
    isLoading: false,
    error: null,
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.fulfilled, handleFetchTasks)
      .addCase(addTask.fulfilled, handleAddTask)
      .addCase(deleteTask.fulfilled, handleDeleteTask)
      .addCase(toggleTask.fulfilled, handleToggle)
      .addMatcher(
        isAnyOf(...actions.map((action) => action.fulfilled)),
        (state) => {
          state.isLoading = false;
          state.error = null
        },
      )
      .addMatcher(isAnyOf(...actions.map(action => action.pending)), state => {
        state.isLoading = true
      })
      .addMatcher(isAnyOf(...actions.map(action => action.rejected)), state => {
        state.isLoading = false
        state.error = ""
      });
  },
});

export const tasksReducer = tasksSlice.reducer;
