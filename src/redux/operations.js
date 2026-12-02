import { createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"
import { nanoid } from "nanoid"

const BASE_URL = "https://jsonplaceholder.typicode.com/todos"

export const fetchTasks = createAsyncThunk("tasks/fetch", async (_, thunkAPI) => {
    try {
        const response = await axios.get(BASE_URL)
        return response.data
    } catch (err) {
        return thunkAPI.rejectWithValue(err.message)
    }
})

export const addTask = createAsyncThunk("tasks/addTask", async (text, thunkAPI) => {
    try {
        const response = await axios.post(`${BASE_URL}/addTask`, {
            body: {
                id: nanoid(),
                title: text,
                completed: false
            }
        })
        return response.data
    } catch (err) {
        return thunkAPI.rejectWithValue(err.message)
    }
})

export const deleteTask = createAsyncThunk("tasks/deleteTask", async (taskId, thunkAPI) => {
    try {
        const response = await axios.delete(`${BASE_URL}/${taskId}`)
        return response.data
    } catch (err) {
        return thunkAPI.rejectWithValue(err.message)
    }
})

export const toggleTask = createAsyncThunk("tasks/toggleTask", async (task, thunkAPI) => {
    try {
        const response = await axios.patch(`${BASE_URL}/${task.id}`, {completed: !task.completed})
        return response.data
    } catch (err) {
        return thunkAPI.rejectWithValue(err.message)
    }
})