import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { taskList, Task } from "../../serverData/taskList";
import { Prioroty, Status } from '../../serverData/types';

interface TaskState {
    tasks: Task[],
    taskToEdit: Task | null,
    taskToDelete: Task | null,
}

const initialState: TaskState = {
    tasks: [...taskList],
    taskToEdit: null,
    taskToDelete: null,
}

export const taskSlice = createSlice({
    name: 'task',
    initialState,
    reducers: {
        addTask(state, action: PayloadAction<{ title: string; priority: Prioroty }>) {
          const newTask: Task = {
            id: Date.now().toString(),
            title: action.payload.title,
            priority: action.payload.priority,
            status: Status.TODO,
            progress: 0,
          }
          state.tasks.push(newTask)
        },
        editTask(state, action: PayloadAction<Task>) {
          state.tasks = state.tasks.map((t) =>
            t.id === action.payload.id ? action.payload : t
          )
        },
        deleteTask(state, action: PayloadAction<string>) {
          state.tasks = state.tasks.filter((t) => t.id !== action.payload)
        },
        setTaskToEdit(state, action: PayloadAction<Task | null>) {
          state.taskToEdit = action.payload
        },
        setTaskToDelete(state, action: PayloadAction<Task | null>) {
          state.taskToDelete = action.payload
        },
      },
})

export default taskSlice.reducer

