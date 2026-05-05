const axios = require("axios");

const LOG_API = "http://20.207.122.201/evaluation-service/logs";

// apna token yaha paste karo
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtZWhhazA4MjEuYmUyM0BjaGl0a2FyYS5lZHUuaW4iLCJleHAiOjE3Nzc5NjA2NTgsImlhdCI6MTc3Nzk1OTc1OCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjM2Y2M5NGNhLWJkODgtNDA4YS04OTJlLWUxYzI1ZjM1M2ZjZCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Im1laGFrIGd1cHRhIiwic3ViIjoiNzBhNjVhNTQtZDNlMi00Njc0LWFiY2EtNmU3ZTdkNjQ4MjgwIn0sImVtYWlsIjoibWVoYWswODIxLmJlMjNAY2hpdGthcmEuZWR1LmluIiwibmFtZSI6Im1laGFrIGd1cHRhIiwicm9sbE5vIjoiMjMxMDk5MDgyMSIsImFjY2Vzc0NvZGUiOiJFWGZ2RHAiLCJjbGllbnRJRCI6IjcwYTY1YTU0LWQzZTItNDY3NC1hYmNhLTZlN2U3ZDY0ODI4MCIsImNsaWVudFNlY3JldCI6InJhTnJQeHJaVkhhVk13QWEifQ.evCMOLATnS9Q-i7l7PbLGfYeWT8dnt6nLP1t04WaMAk";

async function Log(stack, level, pkg, message) {
  try {
    const response = await axios.post(
      LOG_API,
      {
        stack: stack,
        level: level,
        package: pkg,
        message: message,
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Log success:", response.data);
  } catch (error) {
    console.log("Log failed:", error.response?.data || error.message);
  }
}

module.exports = Log;