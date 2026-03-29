import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ChakraProvider, theme } from "@chakra-ui/react";
import GlobalProvider from "./context/GlobalProvider";

createRoot(document.getElementById("root")).render(
  <GlobalProvider>
    <ChakraProvider theme={theme}>
      <App />
    </ChakraProvider>
  </GlobalProvider>,
);
