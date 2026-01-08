import { CustomError } from "../lib/CustomErro.js";

export class SigninEngine {
  #username;
  #passoword;
  #expiresInMins = 30;
  formOk;
  constructor(username, passoword) {
    this.#username = username;
    this.#passoword = passoword;
  }

  //   method
  async loginApi() {
    const response = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: this.#username,
        password: this.#passoword,
        expiresInMins: 30,
      }),
    });
    console.log(response);
    if (!response.ok) CustomError.errorde("newtwork request failed try agin");
    const data = await response.json();
    this.afterLogin(data);
  }

  //   login
  async login() {
    if (this.#username == "emilys" && this.#passoword == "emilyspass") {
      await this.loginApi();
    } else {
      CustomError.errorde("UserName and password not Matchd");
    }
  }

  //   mananged form
  manageForm() {
    const username = document.querySelector("#username");
    const passoword = document.querySelector("#password");
    const signupForm = document.querySelector("#signupForm");
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      this.#username = username.value;
      this.#passoword = passoword.value;
      if (this.#username && this.#passoword) {
        this.formOk = true;
        await this.login();
      } else {
        CustomError.errorde("Password Field is Empty");
      }
    });
  }

  afterLogin(logininfo) {
    localStorage.setItem("logininfo", JSON.stringify(logininfo));
    window.location.href = "http://127.0.0.1:5500/index.html";
  }
}
