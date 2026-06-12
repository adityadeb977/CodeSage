import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { GoogleOAuthProvider } from "@react-oauth/google";

ReactDOM.createRoot(document.getElementById("root")).render(
  <GoogleOAuthProvider clientId="1053510472833-4lpudvv723iohd9n2qn7m2sgd23rdq40.apps.googleusercontent.com">
    <App />
  </GoogleOAuthProvider>
);