import { createRoot } from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import myReduxStore from "./redux/store/store";

const root = createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <Provider store={myReduxStore}>
      <App />
    </Provider>
  </BrowserRouter>,
);
