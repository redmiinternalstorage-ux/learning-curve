// =============================================
// Pihu Tution Classes - app.js
// Madhuram Residency, Ahmedabad
// Teacher: Priyanka Ma'am
// =============================================

const USERS = [{ username: 'pihu', password: 'admin', name: 'Priyanka Ma\'am' }];

function login(username, password) {
  const user = USERS.find(u => u.username === username && u.password === password);
  if (user) {
    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('userName', user.name);
    return true;
  }
  return false;
}

function logout() {
  localStorage.removeItem('loggedIn');
  window.location.href = 'index.html';
}

function isLoggedIn() {
  return localStorage.getItem('loggedIn') === 'true';
}

function requireLogin() {
  if (!isLoggedIn()) window.location.href = 'index.html';
}

// --- Students CRUD ---
function getStudents() {
  return JSON.parse(localStorage.getItem('students') || '[]');
}

function saveStudents(students) {
  localStorage.setItem('students', JSON.stringify(students));
}

function addStudent(data) {
  const students = getStudents();
  const student = { id: 'S' + Date.now(), ...data };
  students.push(student);
  saveStudents(students);
  return student;
}

function updateStudent(id, data) {
  const students = getStudents().map(s => s.id === id ? { ...s, ...data } : s);
  saveStudents(students);
}

function deleteStudent(id) {
  saveStudents(getStudents().filter(s => s.id !== id));
  saveAttendanceAll(getAttendance().filter(a => a.studentId !== id));
  saveFees(getFees().filter(f => f.studentId !== id));
}

// --- Attendance ---
function getAttendance() {
  return JSON.parse(localStorage.getItem('attendance') || '[]');
}

function saveAttendanceAll(records) {
  localStorage.setItem('attendance', JSON.stringify(records));
}

function saveAttendanceRecords(date, records) {
  const all = getAttendance().filter(a => a.date !== date);
  saveAttendanceAll([...all, ...records]);
}

// --- Fees ---
function getFees() {
  return JSON.parse(localStorage.getItem('fees') || '[]');
}

function saveFees(fees) {
  localStorage.setItem('fees', JSON.stringify(fees));
}

function addFeePayment(data) {
  const fees = getFees();
  fees.push({ id: 'F' + Date.now(), ...data });
  saveFees(fees);
}

function getStudentPaidAmount(studentId) {
  return getFees()
    .filter(f => f.studentId === studentId && f.status === 'paid')
    .reduce((sum, f) => sum + f.amount, 0);
}

function getStudentBalance(student) {
  return student.totalFees - getStudentPaidAmount(student.id);
}

// --- UI Helpers ---
function showToast(message, type = 'success') {
  const existing = document.getElementById('toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${message}`;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 3000);
}

function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// Medium label helper
function getMediumBadge(medium) {
  if (medium === 'English') return '<span class="badge-medium eng">English Medium</span>';
  if (medium === 'Gujarati') return '<span class="badge-medium guj">Gujarati Medium</span>';
  return '<span class="badge-medium">-</span>';
}
