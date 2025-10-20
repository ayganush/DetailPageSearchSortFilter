import "./App.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/Route";
import { ToastContainer } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import Footer from "./components/footer/Footer";
import { store, persistor } from "./redux/store/Store";
 

function App() {
  return (
    <>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
      <RouterProvider router={router} />
      <ToastContainer autoClose={1000} />
      </PersistGate>
       </Provider>
    </>
  );
}

export default App;
