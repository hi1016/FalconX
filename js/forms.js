import { $, $$ } from "./dom.js";
import { users, saveUsers, session, setSession, params, planName } from "./store.js";

function init() {
  var who = session();
  var slot = $("#account-slot");
  if (who && slot) {
    slot.innerHTML = '<a href="account.html">' + who.email.split("@")[0] + "</a>";
  }

  $$("form[data-signup]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = form.querySelector("input[type=email]");
      var error = form.querySelector(".form-error");
      var email = (input.value || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (error) error.textContent = "Enter a valid email address.";
        input.focus();
        return;
      }
      location.href = "signup.html?email=" + encodeURIComponent(email);
    });
  });

  var signup = $("#signup-form");
  if (signup) {
    var emailInput = signup.querySelector("[name=email]");
    var planInput = signup.querySelector("[name=plan]");
    if (params().get("email")) emailInput.value = params().get("email");
    if (params().get("plan")) planInput.value = params().get("plan");
    var platformNames = { windows: "Windows", macos: "macOS", linux: "Linux", ios: "iPhone or iPad", android: "Android", router: "router" };
    var platformNote = $("#platform-note");
    var platform = params().get("platform");
    if (platformNote && platformNames[platform]) {
      platformNote.hidden = false;
      platformNote.textContent = "You started from the " + platformNames[platform] + " download. This form saves a demo account in this browser. It does not download an installer.";
    }
    signup.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = emailInput.value.trim().toLowerCase();
      var password = signup.querySelector("[name=password]").value;
      var plan = planInput.value;
      var box = $("#signup-msg");
      if (password.length < 8) {
        box.className = "banner warn";
        box.hidden = false;
        box.textContent = "Use at least 8 characters. This demo stores the password only in your browser.";
        return;
      }
      var list = users().filter(function (u) { return u.email !== email; });
      list.push({ email: email, password: password, plan: plan });
      saveUsers(list);
      setSession({ email: email, plan: plan });
      location.href = "account.html?welcome=1";
    });
  }

  var login = $("#login-form");
  if (login) {
    login.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = login.querySelector("[name=email]").value.trim().toLowerCase();
      var password = login.querySelector("[name=password]").value;
      var box = $("#login-msg");
      var found = users().filter(function (u) { return u.email === email && u.password === password; })[0];
      if (!found) {
        box.className = "banner warn";
        box.hidden = false;
        box.textContent = "Those details do not match an account in this browser.";
        return;
      }
      setSession({ email: found.email, plan: found.plan });
      var next = params().get("next") || "account.html";
      if (!/^[a-z0-9-]+\.html$/.test(next)) next = "account.html";
      location.href = next;
    });
  }

  var account = $("#account-app");
  if (account) {
    if (!who) {
      location.href = "login.html";
      return;
    }
    $("#hello").textContent = who.email;
    $("#plan-label").textContent = planName(who.plan);
    if (params().get("welcome")) {
      var hi = $("#welcome");
      hi.hidden = false;
      hi.textContent = "Account created. Your plan choice is saved in this browser.";
    }
    $("#logout").addEventListener("click", function () {
      setSession(null);
      location.href = "index.html";
    });
    $("#plan-switch").value = who.plan || "year2";
    $("#plan-switch").addEventListener("change", function (event) {
      var list = users().map(function (u) {
        if (u.email === who.email) u.plan = event.target.value;
        return u;
      });
      saveUsers(list);
      setSession({ email: who.email, plan: event.target.value });
      $("#plan-label").textContent = planName(event.target.value);
    });
  }


  var contact = $("#contact-form");
  if (contact) {
    contact.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = {
        name: contact.name.value.trim(),
        email: contact.email.value.trim(),
        topic: contact.topic.value,
        message: contact.message.value.trim()
      };
      if (!data.name || !data.message) return;
      var prev = [];
      try { prev = JSON.parse(localStorage.getItem("falconx-mail") || "[]"); } catch (e) { prev = []; }
      prev.push(data);
      localStorage.setItem("falconx-mail", JSON.stringify(prev));
      var note = $("#contact-msg");
      note.hidden = false;
      contact.reset();
      note.focus();
    });
  }

  var bounty = $("#bounty-form");
  if (bounty) {
    bounty.addEventListener("submit", function (event) {
      event.preventDefault();
      var note = $("#bounty-msg");
      note.hidden = false;
      bounty.reset();
      note.focus();
    });
  }
}

init();
