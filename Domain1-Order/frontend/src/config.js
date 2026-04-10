// // src/config.js


const isLocal = window.location.hostname === "localhost";

const API_BASE_URL = isLocal
  ? "http://127.0.0.1:8000"
  : process.env.REACT_APP_API_URL || "https://chatbot-project-1xfn.onrender.com";

export const WS_BASE_URL = isLocal
  ? "ws://127.0.0.1:8000"
  : process.env.REACT_APP_WS_URL || "wss://chatbot-project-1xfn.onrender.com";

export default API_BASE_URL;
