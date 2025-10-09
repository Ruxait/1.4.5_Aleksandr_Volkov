import { PayloadAction, createSlice } from "@reduxjs/toolkit"

interface UIState {
    showAddEditModal: boolean
    showDeleteModal: boolean
  }
  
const initialState: UIState = {
    showAddEditModal: false,
    showDeleteModal: false,
  }
  
export const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
      setShowAddEditModal(state, action: PayloadAction<boolean>) {
        state.showAddEditModal = action.payload
      },
      setShowDeleteModal(state, action: PayloadAction<boolean>) {
        state.showDeleteModal = action.payload
      },
    },
  })
  
export default uiSlice.reducer