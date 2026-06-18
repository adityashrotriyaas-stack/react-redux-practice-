export const addModel = (model) => ({
  type: "ADD_MODEL",
  payload: model,
});

export const deleteModel = (index) => ({
  type: "DELETE_MODEL",
  payload: index,
});

export const editModel = (index, model) => ({
  type: "EDIT_MODEL",
  payload: { index, model },
});
