/** Router berbasis hash (#/home, #/task/:id, ...) sehingga tombol Back browser berfungsi. */
const root = document.getElementById("app");

function go(path, forceRender = false) {
  const target = `#${path}`;
  if (location.hash === target) {
    if (forceRender) render();
  } else {
    location.hash = target;
  }
}

function resolve(path) {
  const [, page, id] = path.split("/");

  if (!Auth.isLoggedIn()) return Views.login(go);

  switch (page) {
    case "add":
      return Views.form(go);
    case "edit": {
      const task = TaskService.get(id);
      return task ? Views.form(go, task) : Views.home(go);
    }
    case "task": {
      const task = TaskService.get(id);
      return task ? Views.detail(go, task) : Views.home(go);
    }
    default:
      return Views.home(go);
  }
}

function render() {
  const path = location.hash.slice(1) || "/home";
  root.replaceChildren(resolve(path));
}

window.addEventListener("hashchange", render);
render();
