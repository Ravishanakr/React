const countReducer = (state, action) => {
  if (action.type == "INC") {
    state = { count: state.count + 1 };
  } else if (action.type == "INC") {
    state = { count: state.count - 1 };
  } else {
    state = { count: 0 };
  }

  return state;
};

export default countReducer;
