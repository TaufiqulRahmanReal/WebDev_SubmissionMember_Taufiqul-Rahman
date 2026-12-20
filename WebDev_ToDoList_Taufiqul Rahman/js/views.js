/** Setiap view mengembalikan elemen DOM satu layar. `go` = fungsi navigasi. */
const Views = {
  login(go) {
    const error = el("p", { class: "error", role: "alert" });
    const email = el("input", { class: "input", id: "email", type: "email", placeholder: "Email", autocomplete: "email", required: true });
    const password = el("input", { class: "input", id: "password", type: "password", placeholder: "Password", autocomplete: "current-password", required: true });

    const form = el("form", {
      class: "form",
      novalidate: true,
      onsubmit: (event) => {
        event.preventDefault();
        if (!email.checkValidity() || !password.value) {
          error.textContent = "Masukkan email yang valid dan password.";
          return;
        }
        Auth.login(email.value.trim());
        TaskService.seedIfEmpty();
        go("/home");
      },
    },
      el("label", { class: "visually-hidden", for: "email" }, "Email"), email,
      el("label", { class: "visually-hidden", for: "password" }, "Password"), password,
      error,
      el("button", { class: "btn btn--block", type: "submit" }, "Login")
    );

    return el("main", { class: "screen" }, el("h1", { class: "title" }, "Student Task"), form);
  },

  home(go) {
    const tasks = TaskService.list();
    const count = TaskService.pendingCount();

    const list = tasks.length
      ? el("ul", { class: "task-list" }, tasks.map((task) =>
          el("li", {},
            el("button", {
              class: `task-card${task.done ? " task-card--done" : ""}`,
              type: "button",
              onclick: () => go(`/task/${task.id}`),
            },
              el("span", { class: "task-card__name" }, task.name),
              el("span", { class: "task-card__deadline" }, `Deadline: ${formatDate(task.deadline)}`)
            )
          )
        ))
      : el("p", { class: "empty" }, "Belum ada task. Tekan + untuk menambah.");

    return el("main", { class: "screen" },
      el("div", { class: "topbar" },
        el("button", { class: "btn btn--link", type: "button", onclick: () => { Auth.logout(); go("/login"); } }, "Logout")
      ),
      el("h1", { class: "title" }, "Hi, Student 👋"),
      el("p", { class: "subtitle" }, `You have ${count} task${count === 1 ? "" : "s"} today`),
      list,
      el("button", { class: "fab", type: "button", "aria-label": "Add task", onclick: () => go("/add") }, "+")
    );
  },

  /** Form untuk Create (task kosong) dan Update (task terisi). */
  form(go, task = null) {
    const isEdit = Boolean(task);
    const error = el("p", { class: "error", role: "alert" });
    const name = el("input", { class: "input", id: "name", placeholder: "Task Name", required: true, maxlength: 80, value: task?.name ?? "" });
    const deadline = el("input", { class: "input", id: "deadline", type: "date", required: true, value: task?.deadline ?? "" });
    const notes = el("textarea", { class: "input", id: "notes", placeholder: "Notes", maxlength: 500 }, task?.notes ?? "");

    const form = el("form", {
      class: "form",
      novalidate: true,
      onsubmit: (event) => {
        event.preventDefault();
        if (!name.value.trim() || !deadline.value) {
          error.textContent = "Nama task dan deadline wajib diisi.";
          return;
        }
        const data = { name: name.value, deadline: deadline.value, notes: notes.value };
        if (isEdit) {
          TaskService.update(task.id, { name: data.name.trim(), deadline: data.deadline, notes: data.notes.trim() });
          go(`/task/${task.id}`);
        } else {
          TaskService.create(data);
          go("/home");
        }
      },
    },
      el("label", { class: "visually-hidden", for: "name" }, "Task Name"), name,
      el("label", { class: "visually-hidden", for: "deadline" }, "Deadline"), deadline,
      el("label", { class: "visually-hidden", for: "notes" }, "Notes"), notes,
      error,
      el("button", { class: "btn", type: "submit" }, "Save Task")
    );

    return el("main", { class: "screen" },
      el("button", { class: "btn btn--link back", type: "button", onclick: () => go(isEdit ? `/task/${task.id}` : "/home") }, "← Back"),
      el("h1", { class: "title" }, isEdit ? "Edit Task" : "Add New Task"),
      form
    );
  },

  detail(go, task) {
    return el("main", { class: "screen" },
      el("button", { class: "btn btn--link back", type: "button", onclick: () => go("/home") }, "← Back"),
      el("h1", { class: "title" }, task.name),
      el("p", { class: "subtitle" }, `Deadline: ${formatDate(task.deadline, true)}`),
      task.done ? el("p", { class: "subtitle" }, el("span", { class: "badge" }, "Done ✓")) : null,
      el("p", { class: "notes-card" }, task.notes || "Tidak ada catatan."),
      el("div", { class: "actions" },
        el("button", {
          class: "btn btn--pill",
          type: "button",
          onclick: () => { TaskService.update(task.id, { done: !task.done }); go(`/task/${task.id}`, true); },
        }, task.done ? "Mark as Undone" : "Mark as Done"),
        el("button", { class: "btn btn--pill btn--outline", type: "button", onclick: () => go(`/edit/${task.id}`) }, "Edit"),
        el("button", {
          class: "btn btn--pill btn--danger",
          type: "button",
          onclick: () => {
            if (confirm(`Hapus task "${task.name}"?`)) {
              TaskService.remove(task.id);
              go("/home");
            }
          },
        }, "Delete")
      )
    );
  },
};
