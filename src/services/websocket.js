const socket = new WebSocket("ws://localhost:5000");

socket.onopen = () => {
  console.log("â WebSocket Connected");
};

socket.onerror = (err) => {
  console.error("â WebSocket Error:", err);
};

socket.onclose = () => {
  console.log("â WebSocket Closed");
};

export default socket;
socket.close();
