import { UserEngine } from "./userProfileEngine.js";
const logininfo = JSON.parse(localStorage.getItem("logininfo"));
const userinfo = new UserEngine(logininfo.accessToken);

window.addEventListener("DOMContentLoaded", () => {
  userinfo.getUserinfo();
});
