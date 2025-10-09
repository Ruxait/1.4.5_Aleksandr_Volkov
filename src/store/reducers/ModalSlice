import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Priority } from '../../serverData/types';

interface ModalState {
  title: string
  priority: Priority
}

const initialState: ModalState = {
  title: '',
  priority: Priority.MEDIUM,
}

export const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    setTitle(state, action: PayloadAction<string>) {
      state.title = action.payload
    },
    setPriority(state, action: PayloadAction<Priority>) {
      state.priority = action.payload
    },
    resetModal(state) {
      state.title = ''
      state.priority = Priority.MEDIUM
    },
  },
})

export default modalSlice.reducer
