export const selectTasks = (state) => state.tasks.items;
export const selectStatusFilter = (state) => state.filters.status;
export const selectIsLoading = (state) => state.tasks.isLoading;
export const selectError = (state) => state.tasks.error;

// const count = tasks.reduce(
//   (acc, task) => {
//     if (task.completed) {
//       acc.completed += 1;
//     } else {
//       acc.active += 1;
//     }
//     return acc;
//   },
//   { active: 0, completed: 0 },
// );

export const selectTaskCount = (state) => {
  const tasks = selectTasks(state);
  return tasks.reduce(
    (acc, task) => {
      if (task.completed) {
        acc.completed += 1;
      } else {
        acc.active += 1;
      }
      return acc;
    },
    { active: 0, completed: 0 },
  );
};
