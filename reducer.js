const initialState = {
  models: [],
};

const modelReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_MODEL":
      return {
        ...state,
        models: [...state.models, action.payload],
      };
    case "DELETE_MODEL":
      return {
        ...state,
        models: state.models.filter((_, i) => i !== action.payload),
      };
    case "EDIT_MODEL": {
      const { index, model } = action.payload;
      const updated = [...state.models];
      updated[index] = model;
      return { ...state, models: updated };
    }
    default:
      return state;
  }
};

export default modelReducer;
