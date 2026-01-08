import { Supplier } from "../../HtmlProvider/UserProfile.js";
import { CustomError } from "../../lib/CustomErro.js";

export class UserEngine {
  #accesToken;
  info;
  constructor(token) {
    this.#accesToken = token;
  }
  // get user info
  async getUserinfo() {
    const profileHolder = document.querySelector("#profile");
    profileHolder.innerHTML = Supplier.ProfileDomSkeletion();
    try {
      const response = await fetch("https://dummyjson.com/auth/me", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.#accesToken}`,
        },
      });
      const data = await response.json();
      this.info = data;
      this.renderHtml();
    } catch (error) {
      console.log("Error from Get User Profile", error);
      CustomError.errorde(`"Error from Get User Profile", ${error.message}`);
    }
  }

  renderHtml() {
    const dom = Supplier.ProfileDom(this.info);
    const profileHolder = document.querySelector("#profile");
    profileHolder.innerHTML = dom;
    this.backToDashboard(profileHolder.children[0]);
    // console.log(profileHolder);
  }

  backToDashboard(topDom) {
    topDom.addEventListener("click", (events) => {
      const getElementidName = events.target.getAttribute("id");
      if (getElementidName === "backToDash") {  
        window.history.back();
      }
    });
  }
}
