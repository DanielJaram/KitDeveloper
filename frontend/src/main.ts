import { TaskCampusApp } from "./pages/TaskCampusApp.js";

const root = document.getElementById("app");

if (!root) {
  throw new Error("App root element was not found.");
}

void new TaskCampusApp(root).start();
