/** Logika data Task (CRUD) dan sesi login sederhana. */
const TASKS_KEY = "student-task:tasks";
const SESSION_KEY = "student-task:session";

const TaskService = {
  /** READ: semua task, yang belum selesai lebih dulu lalu urut deadline. */
  list() {
    return Store.get(TASKS_KEY, []).sort(
      (a, b) => a.done - b.done || a.deadline.localeCompare(b.deadline)
    );
  },

  /** READ: satu task berdasarkan id. */
  get(id) {
    return Store.get(TASKS_KEY, []).find((task) => task.id === id) || null;
  },

  /** CREATE: tambah task baru. */
  create({ name, deadline, notes }) {
    const tasks = Store.get(TASKS_KEY, []);
    const task = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name: name.trim(),
      deadline,
      notes: notes.trim(),
      done: false,
    };
    Store.set(TASKS_KEY, [...tasks, task]);
    return task;
  },

  /** UPDATE: ubah sebagian field task (nama, deadline, notes, done). */
  update(id, changes) {
    const tasks = Store.get(TASKS_KEY, []).map((task) =>
      task.id === id ? { ...task, ...changes } : task
    );
    Store.set(TASKS_KEY, tasks);
  },

  /** DELETE: hapus task. */
  remove(id) {
    Store.set(TASKS_KEY, Store.get(TASKS_KEY, []).filter((task) => task.id !== id));
  },

  pendingCount() {
    return this.list().filter((task) => !task.done).length;
  },

  /** Isi contoh data (sesuai desain) saat pertama kali dipakai. */
  seedIfEmpty() {
    if (Store.get(TASKS_KEY, null) !== null) return;
    const year = new Date().getFullYear();
    [
      ["UI/UX Assignment", `${year}-12-24`, "This task is about designing the login and home screen for UI/UX mini project."],
      ["Project Manajement Assignment", `${year}-12-26`, "Susun timeline dan pembagian tugas tim."],
      ["Interview", `${year}-12-28`, "Siapkan portofolio dan pertanyaan untuk pewawancara."],
    ].forEach(([name, deadline, notes]) => this.create({ name, deadline, notes }));
  },
};

const Auth = {
  isLoggedIn: () => Boolean(Store.get(SESSION_KEY)),
  login: (email) => Store.set(SESSION_KEY, { email }),
  logout: () => Store.remove(SESSION_KEY),
};

/** Format tanggal "YYYY-MM-DD" ke teks yang mudah dibaca. */
const formatDate = (isoDate, long = false) => {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(
    "en-GB",
    long ? { day: "numeric", month: "long", year: "numeric" } : { day: "numeric", month: "short" }
  );
};
