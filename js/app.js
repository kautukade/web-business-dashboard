"use strict";

const STORAGE_PREFIX = "vertex_business_";

const DEFAULT_SETTINGS = {
  fullName: "Kautuk Ade",
  email: "kautuk@example.com",
  role: "Administrator",
  profilePhone: "+91 98765 43210",
  jobTitle: "Frontend Developer",
  bio: "Building clean and useful digital experiences.",
  avatarDataUrl: "",
  company: "IT Cyber Business Suite",
  businessEmail: "hello@itcyber.example",
  phone: "+91 98765 43210",
  website: "https://example.com",
  taxId: "",
  address: "",
  city: "Pune",
  country: "India",
  theme: "light",
  accentColor: "blue",
  density: "comfortable",
  fontSize: "medium",
  showWelcome: true,
  reduceMotion: false,
  confirmDelete: true,
  locale: "en-IN",
  timezone: "Asia/Kolkata",
  currency: "USD",
  dateFormat: "locale",
  emailAlerts: true,
  taskReminders: true,
  leadAlerts: true,
  projectUpdates: true,
  weeklyReport: true,
  notificationSounds: false,
  browserNotifications: false,
  twoFactorEnabled: false,
  sessionTimeout: "60",
  loginAlerts: "new-device"
};

const ACCENT_PALETTES = {
  blue: { primary: "#2563eb", dark: "#1d4ed8", rgb: "37, 99, 235" },
  green: { primary: "#16845b", dark: "#116b49", rgb: "22, 132, 91" },
  purple: { primary: "#7c3aed", dark: "#6d28d9", rgb: "124, 58, 237" },
  orange: { primary: "#d97706", dark: "#b45309", rgb: "217, 119, 6" }
};

const seedData = {
  customers: [
    { id: 1, name: "Ananya Sharma", company: "Growth Media", email: "ananya@growthmedia.com", phone: "+91 98765 43210", status: "Active", joined: "2026-07-12" },
    { id: 2, name: "Rahul Verma", company: "Care Dental Clinic", email: "rahul@caredental.in", phone: "+91 98220 11005", status: "Active", joined: "2026-07-15" },
    { id: 3, name: "Priya Mehta", company: "Nexa Solutions", email: "priya@nexasolutions.io", phone: "+91 99870 22114", status: "Active", joined: "2026-07-18" },
    { id: 4, name: "Arjun Patel", company: "Apex Retail", email: "arjun@apexretail.in", phone: "+91 97655 88990", status: "Inactive", joined: "2026-06-28" },
    { id: 5, name: "Neha Joshi", company: "BrightPay Finance", email: "neha@brightpay.co", phone: "+91 98901 33550", status: "Active", joined: "2026-07-22" },
    { id: 6, name: "Sameer Khan", company: "Orion Logistics", email: "sameer@orionlogistics.in", phone: "+91 99230 44771", status: "Inactive", joined: "2026-05-11" }
  ],
  leads: [
    { id: 1, name: "Ritika Desai", company: "Pixel Craft", email: "ritika@pixelcraft.in", source: "Website", value: 8500, stage: "New" },
    { id: 2, name: "Karan Malhotra", company: "Urban Foods", email: "karan@urbanfoods.com", source: "Referral", value: 12500, stage: "Contacted" },
    { id: 3, name: "Isha Nair", company: "Wellness Hub", email: "isha@wellnesshub.in", source: "LinkedIn", value: 9800, stage: "Qualified" },
    { id: 4, name: "Vikram Rao", company: "EduSpark", email: "vikram@eduspark.org", source: "Campaign", value: 15750, stage: "Won" },
    { id: 5, name: "Pooja Singh", company: "Style Street", email: "pooja@stylestreet.in", source: "Website", value: 6200, stage: "Lost" },
    { id: 6, name: "Aditya Kulkarni", company: "CloudNine Tech", email: "aditya@cloudnine.tech", source: "Referral", value: 18400, stage: "Qualified" }
  ],
  projects: [
    { id: 1, projectName: "AI Lead Automation", client: "Growth Media", startDate: "2026-07-20", deadline: "2026-08-10", status: "In Progress" },
    { id: 2, projectName: "Business Website", client: "Care Dental Clinic", startDate: "2026-07-15", deadline: "2026-07-30", status: "Completed" },
    { id: 3, projectName: "Customer Support Portal", client: "Nexa Solutions", startDate: "2026-07-25", deadline: "2026-08-22", status: "New" },
    { id: 4, projectName: "Sales Analytics Dashboard", client: "Apex Retail", startDate: "2026-07-05", deadline: "2026-08-05", status: "In Progress" },
    { id: 5, projectName: "Mobile App UI Refresh", client: "BrightPay Finance", startDate: "2026-06-12", deadline: "2026-07-28", status: "On Hold" },
    { id: 6, projectName: "Cloud Migration Plan", client: "Orion Logistics", startDate: "2026-06-01", deadline: "2026-07-15", status: "Cancelled" },
    { id: 7, projectName: "Dental Appointment System", client: "SmileCare Dental", startDate: "2026-07-18", deadline: "2026-08-18", status: "New" }
  ],
  tasks: [
    { id: 1, title: "Finalize homepage wireframe", assignee: "Kautuk Ade", dueDate: "2026-07-29", priority: "High", status: "Pending" },
    { id: 2, title: "Review customer import file", assignee: "Ananya Sharma", dueDate: "2026-07-30", priority: "Medium", status: "In Progress" },
    { id: 3, title: "Send project progress update", assignee: "Rahul Verma", dueDate: "2026-07-28", priority: "High", status: "Overdue" },
    { id: 4, title: "Prepare monthly performance report", assignee: "Priya Mehta", dueDate: "2026-08-01", priority: "Medium", status: "Pending" },
    { id: 5, title: "Test mobile navigation", assignee: "Kautuk Ade", dueDate: "2026-07-27", priority: "Low", status: "Done" },
    { id: 6, title: "Schedule client feedback call", assignee: "Neha Joshi", dueDate: "2026-08-02", priority: "Low", status: "In Progress" }
  ]
};

const monthlyPerformance = [
  { month: "January", value: 60 },
  { month: "February", value: 72 },
  { month: "March", value: 85 },
  { month: "April", value: 78 }
];

const recentActivities = [
  { title: "New customer added", time: "10 minutes ago", icon: "assets/icons/user-plus.svg" },
  { title: "Project marked as completed", time: "1 hour ago", icon: "assets/icons/check-circle.svg" },
  { title: "New lead received", time: "2 hours ago", icon: "assets/icons/target.svg" },
  { title: "Meeting scheduled", time: "Yesterday", icon: "assets/icons/calendar.svg" },
  { title: "Project deadline updated", time: "Yesterday", icon: "assets/icons/clock.svg" }
];

const NOTIFICATION_STORAGE_KEY = `${STORAGE_PREFIX}notifications`;
const DEFAULT_NOTIFICATIONS = [
  { id: "welcome", title: "Welcome to IT Cyber", message: "Your business dashboard is ready to use.", icon: "assets/icons/dashboard.svg", href: "index.html", createdAt: Date.now() - 4 * 60 * 1000, read: false },
  { id: "lead-alert", title: "New lead received", message: "A new website enquiry is waiting in the lead pipeline.", icon: "assets/icons/target.svg", href: "leads.html", createdAt: Date.now() - 38 * 60 * 1000, read: false },
  { id: "task-alert", title: "Task needs attention", message: "Review overdue and high-priority tasks assigned to your team.", icon: "assets/icons/check-square.svg", href: "tasks.html", createdAt: Date.now() - 2 * 60 * 60 * 1000, read: false },
  { id: "project-update", title: "Project status updated", message: "The Business Website project was marked as completed.", icon: "assets/icons/check-circle.svg", href: "projects.html", createdAt: Date.now() - 26 * 60 * 60 * 1000, read: true }
];

let notifications = loadNotifications();

function loadNotifications() {
  try {
    const stored = localStorage.getItem(NOTIFICATION_STORAGE_KEY);
    if (stored === null) return clone(DEFAULT_NOTIFICATIONS);
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : clone(DEFAULT_NOTIFICATIONS);
  } catch (error) {
    return clone(DEFAULT_NOTIFICATIONS);
  }
}

function saveNotifications() {
  try {
    localStorage.setItem(NOTIFICATION_STORAGE_KEY, JSON.stringify(notifications));
  } catch (error) {
    showToast("Browser storage is unavailable. Notifications will reset after refresh.");
  }
}

function notificationTimeLabel(value) {
  const timestamp = Number(value);
  if (!Number.isFinite(timestamp)) return "Recently";
  const seconds = Math.max(0, Math.round((Date.now() - timestamp) / 1000));
  if (seconds < 45) return "Just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;
  return formatDate(new Date(timestamp));
}

function canUseBrowserNotifications() {
  return "Notification" in window && window.isSecureContext;
}

function sendBrowserNotification(notification) {
  const settings = loadSettings();
  if (!settings.browserNotifications || !canUseBrowserNotifications() || Notification.permission !== "granted") return false;
  try {
    const browserNotification = new Notification(notification.title, {
      body: notification.message,
      icon: new URL("assets/images/it-cyber-favicon.png", window.location.href).href,
      badge: new URL("assets/images/it-cyber-favicon.png", window.location.href).href,
      tag: `it-cyber-${notification.id}`,
      renotify: false
    });
    browserNotification.onclick = () => {
      window.focus();
      if (notification.href) window.location.href = notification.href;
      browserNotification.close();
    };
    window.setTimeout(() => browserNotification.close(), 8000);
    return true;
  } catch (error) {
    return false;
  }
}

function addNotification({ title, message, icon = "assets/icons/bell.svg", href = "index.html", browser = true, preferenceKey = "" }) {
  if (preferenceKey && loadSettings()[preferenceKey] === false) return null;
  const notification = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: String(title || "Notification"),
    message: String(message || ""),
    icon,
    href,
    createdAt: Date.now(),
    read: false
  };
  notifications.unshift(notification);
  notifications = notifications.slice(0, 50);
  saveNotifications();
  document.dispatchEvent(new CustomEvent("notificationschanged"));
  if (browser) sendBrowserNotification(notification);
  return notification;
}

const revenueSets = {
  quarter: [
    { label: "Jan", value: 18500 }, { label: "Feb", value: 22400 }, { label: "Mar", value: 27800 }, { label: "Apr", value: 24100 }
  ],
  half: [
    { label: "Jan", value: 18500 }, { label: "Feb", value: 22400 }, { label: "Mar", value: 27800 }, { label: "Apr", value: 24100 }, { label: "May", value: 31200 }, { label: "Jun", value: 29800 }
  ],
  year: [
    { label: "Jan", value: 18500 }, { label: "Feb", value: 22400 }, { label: "Mar", value: 27800 }, { label: "Apr", value: 24100 }, { label: "May", value: 31200 }, { label: "Jun", value: 29800 },
    { label: "Jul", value: 34600 }, { label: "Aug", value: 32100 }, { label: "Sep", value: 37500 }, { label: "Oct", value: 39800 }, { label: "Nov", value: 41200 }, { label: "Dec", value: 45600 }
  ]
};

const state = {
  customers: loadCollection("customers"),
  leads: loadCollection("leads"),
  projects: loadCollection("projects"),
  tasks: loadCollection("tasks")
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadCollection(name) {
  try {
    const stored = localStorage.getItem(`${STORAGE_PREFIX}${name}`);
    return stored ? JSON.parse(stored) : clone(seedData[name]);
  } catch (error) {
    return clone(seedData[name]);
  }
}

function saveCollection(name) {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${name}`, JSON.stringify(state[name]));
  } catch (error) {
    showToast("Browser storage is unavailable. Changes will last until refresh.");
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getSettingsLocale(settings = loadSettings()) {
  return ["en-IN", "en-US", "en-GB"].includes(settings.locale) ? settings.locale : "en-US";
}

function formatDate(value, settings = loadSettings()) {
  if (!value) return "—";
  const date = value instanceof Date ? value : new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return String(value);
  if (settings.dateFormat === "iso") {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  const locale = getSettingsLocale(settings);
  const month = new Intl.DateTimeFormat(locale, { month: "short" }).format(date);
  const day = String(date.getDate()).padStart(2, "0");
  const year = date.getFullYear();
  if (settings.dateFormat === "month-first") return `${month} ${day}, ${year}`;
  if (settings.dateFormat === "day-first") return `${day} ${month} ${year}`;
  return new Intl.DateTimeFormat(locale, { day: "2-digit", month: "short", year: "numeric" }).format(date);
}

function formatMoney(value, settings = loadSettings()) {
  return new Intl.NumberFormat(getSettingsLocale(settings), {
    style: "currency",
    currency: settings.currency || "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function statusClass(status) {
  return `status-${String(status).toLowerCase().replaceAll(" ", "-")}`;
}

function showToast(message) {
  let toast = document.querySelector("#appToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "appToast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function setSidebarState(isOpen) {
  document.body.classList.toggle("sidebar-open", isOpen);
  const menuButton = document.querySelector("#menuButton");
  const overlay = document.querySelector("#sidebarOverlay");
  if (menuButton) {
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  }
  if (overlay) overlay.setAttribute("aria-hidden", String(!isOpen));
}

function getInitials(name) {
  return String(name || "User")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "U";
}

function splitCompanyName(company) {
  const parts = String(company || "IT Cyber Business Suite").trim().split(/\s+/);
  return { short: parts.shift() || "IT", suffix: parts.join(" ") || "Business Suite" };
}

function applySettings(settings = loadSettings()) {
  const palette = ACCENT_PALETTES[settings.accentColor] || ACCENT_PALETTES.blue;
  const resolvedTheme = settings.theme === "system"
    ? (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : settings.theme;
  document.documentElement.dataset.theme = resolvedTheme === "dark" ? "dark" : "light";
  document.documentElement.dataset.fontSize = settings.fontSize || "medium";
  document.documentElement.dataset.reduceMotion = String(Boolean(settings.reduceMotion));
  document.documentElement.style.setProperty("--color-primary", palette.primary);
  document.documentElement.style.setProperty("--color-primary-dark", palette.dark);
  document.documentElement.style.setProperty("--color-primary-rgb", palette.rgb);
  if (document.body) document.body.dataset.density = settings.density || "comfortable";

  const initials = getInitials(settings.fullName);
  document.querySelectorAll("[data-user-name]").forEach((element) => { element.textContent = settings.fullName || DEFAULT_SETTINGS.fullName; });
  document.querySelectorAll("[data-user-role]").forEach((element) => { element.textContent = settings.role || DEFAULT_SETTINGS.role; });
  document.querySelectorAll("[data-user-job-title]").forEach((element) => { element.textContent = settings.jobTitle || DEFAULT_SETTINGS.jobTitle; });
  document.querySelectorAll("[data-user-email]").forEach((element) => { element.textContent = settings.email || DEFAULT_SETTINGS.email; });
  document.querySelectorAll("[data-user-phone]").forEach((element) => { element.textContent = settings.profilePhone || "Not provided"; });
  document.querySelectorAll("[data-user-location]").forEach((element) => { element.textContent = [settings.city, settings.country].filter(Boolean).join(", ") || "Not provided"; });
  document.querySelectorAll("[data-user-timezone]").forEach((element) => { element.textContent = settings.timezone || DEFAULT_SETTINGS.timezone; });
  document.querySelectorAll("[data-user-theme]").forEach((element) => { element.textContent = `${String(settings.theme || "light").charAt(0).toUpperCase()}${String(settings.theme || "light").slice(1)}`; });
  document.querySelectorAll("[data-user-initials]").forEach((element) => { element.textContent = initials; });
  document.querySelectorAll("[data-user-avatar]").forEach((avatar) => {
    const image = avatar.querySelector("[data-user-avatar-image]");
    const initialsElement = avatar.querySelector("[data-user-initials]");
    if (image) {
      if (settings.avatarDataUrl) {
        image.src = settings.avatarDataUrl;
        image.hidden = false;
        if (initialsElement) initialsElement.hidden = true;
      } else {
        image.removeAttribute("src");
        image.hidden = true;
        if (initialsElement) initialsElement.hidden = false;
      }
    }
  });
  const company = splitCompanyName(settings.company);
  document.querySelectorAll("[data-company-short]").forEach((element) => { element.textContent = company.short; });
  document.querySelectorAll("[data-company-suffix]").forEach((element) => { element.textContent = company.suffix; });
  const welcome = document.querySelector(".welcome-panel");
  if (welcome) welcome.hidden = settings.showWelcome === false;
}

function refreshCurrentDate(settings = loadSettings()) {
  const now = new Date();
  document.querySelectorAll("[data-current-date]").forEach((element) => {
    element.textContent = new Intl.DateTimeFormat(getSettingsLocale(settings), {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: settings.timezone || "Asia/Kolkata"
    }).format(now);
  });
  document.querySelectorAll("[data-current-year]").forEach((element) => { element.textContent = String(now.getFullYear()); });
}

function persistSettings(updates) {
  const merged = { ...loadSettings(), ...updates };
  try {
    localStorage.setItem(`${STORAGE_PREFIX}settings`, JSON.stringify(merged));
  } catch (error) {
    showToast("Browser storage is unavailable. Settings could not be saved.");
  }
  applySettings(merged);
  refreshCurrentDate(merged);
  return merged;
}

function confirmAction(message) {
  return loadSettings().confirmDelete === false || window.confirm(message);
}

function playNotificationSound() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  try {
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = 620;
    gain.gain.setValueAtTime(0.035, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.12);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.12);
    oscillator.addEventListener("ended", () => context.close());
  } catch (error) {
    /* Sound is optional and may be blocked by browser policy. */
  }
}

function signOutUser() {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}signed_out`, "true");
  } catch (error) {
    /* Redirect still works when browser storage is unavailable. */
  }
  window.location.href = "login.html";
}

function initProfileMenu() {
  const profile = document.querySelector(".profile");
  if (!profile || profile.dataset.menuReady === "true") return;
  profile.dataset.menuReady = "true";
  profile.classList.add("profile-menu");
  profile.removeAttribute("aria-label");
  profile.innerHTML = `
    <button class="profile-trigger" id="profileMenuButton" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="profileDropdownMenu">
      <span class="profile__avatar" data-user-avatar aria-hidden="true"><img data-user-avatar-image alt="" hidden><span data-user-initials>KA</span></span>
      <span class="profile__details"><strong data-user-name>Kautuk Ade</strong><span data-user-role>Administrator</span></span>
      <img class="profile-trigger__chevron" src="assets/icons/chevron-down.svg" alt="">
    </button>
    <div class="profile-dropdown" id="profileDropdownMenu" role="menu" hidden>
      <div class="profile-dropdown__header">
        <span class="profile__avatar profile__avatar--menu" data-user-avatar aria-hidden="true"><img data-user-avatar-image alt="" hidden><span data-user-initials>KA</span></span>
        <div><strong data-user-name>Kautuk Ade</strong><span data-user-email>kautuk@example.com</span></div>
      </div>
      <div class="profile-dropdown__group">
        <a class="profile-dropdown__item" href="profile.html" role="menuitem"><img src="assets/icons/user.svg" alt=""><span><strong>My profile</strong><small>View account overview</small></span></a>
        <a class="profile-dropdown__item" href="profile.html#edit-profile" role="menuitem"><img src="assets/icons/edit.svg" alt=""><span><strong>Edit profile</strong><small>Update personal details</small></span></a>
      </div>
      <div class="profile-dropdown__group">
        <a class="profile-dropdown__item" href="settings.html#profileSettingsForm" role="menuitem"><img src="assets/icons/settings.svg" alt=""><span><strong>Account settings</strong><small>Business and appearance</small></span></a>
        <a class="profile-dropdown__item" href="settings.html#notificationSettingsForm" role="menuitem"><img src="assets/icons/bell.svg" alt=""><span><strong>Notifications</strong><small>Manage alert preferences</small></span></a>
      </div>
      <button class="profile-dropdown__item profile-dropdown__item--danger" type="button" role="menuitem" data-sign-out><img src="assets/icons/log-out.svg" alt=""><span><strong>Sign out</strong><small>End this demo session</small></span></button>
    </div>`;

  const button = profile.querySelector("#profileMenuButton");
  const menu = profile.querySelector("#profileDropdownMenu");
  const setOpen = (open) => {
    menu.hidden = !open;
    profile.classList.toggle("profile-menu--open", open);
    button.setAttribute("aria-expanded", String(open));
  };

  button.addEventListener("click", (event) => {
    event.stopPropagation();
    setOpen(menu.hidden);
  });
  menu.addEventListener("click", (event) => event.stopPropagation());
  document.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      setOpen(false);
      button.focus();
    }
  });
  profile.querySelector("[data-sign-out]")?.addEventListener("click", signOutUser);
}

function initNotificationCenter() {
  const button = document.querySelector("#notificationButton");
  if (!button || button.dataset.notificationReady === "true") return;
  button.dataset.notificationReady = "true";

  const legacyDot = button.querySelector(".notification-dot");
  if (legacyDot) {
    legacyDot.className = "notification-count";
    legacyDot.setAttribute("aria-hidden", "true");
  }

  const wrapper = document.createElement("div");
  wrapper.className = "notification-center";
  button.parentNode.insertBefore(wrapper, button);
  wrapper.appendChild(button);

  const panel = document.createElement("section");
  panel.className = "notification-panel";
  panel.id = "notificationPanel";
  panel.setAttribute("aria-label", "Notifications");
  panel.hidden = true;
  wrapper.appendChild(panel);
  button.setAttribute("aria-haspopup", "dialog");
  button.setAttribute("aria-controls", panel.id);
  button.setAttribute("aria-expanded", "false");

  const setOpen = (open) => {
    panel.hidden = !open;
    wrapper.classList.toggle("notification-center--open", open);
    button.setAttribute("aria-expanded", String(open));
    if (open) panel.querySelector("[data-mark-all-read], [data-notification-id], [data-notification-settings]")?.focus();
  };

  const render = () => {
    const unreadCount = notifications.filter((item) => !item.read).length;
    const badge = button.querySelector(".notification-count");
    if (badge) {
      badge.textContent = unreadCount > 9 ? "9+" : String(unreadCount);
      badge.hidden = unreadCount === 0;
    }
    button.setAttribute("aria-label", unreadCount ? `View notifications, ${unreadCount} unread` : "View notifications, none unread");

    const items = notifications.map((item) => `
      <button class="notification-item${item.read ? "" : " notification-item--unread"}" type="button" data-notification-id="${escapeHtml(item.id)}" data-notification-href="${escapeHtml(item.href || "")}">
        <span class="notification-item__icon"><img src="${escapeHtml(item.icon || "assets/icons/bell.svg")}" alt=""></span>
        <span class="notification-item__content"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.message)}</span><small>${escapeHtml(notificationTimeLabel(item.createdAt))}</small></span>
        ${item.read ? "" : '<span class="notification-item__unread" aria-label="Unread"></span>'}
      </button>`).join("");

    panel.innerHTML = `
      <div class="notification-panel__header">
        <div><p class="eyebrow">Activity center</p><h2>Notifications</h2><span>${unreadCount} unread</span></div>
        <button class="notification-panel__close" type="button" data-close-notifications aria-label="Close notifications">&times;</button>
      </div>
      <div class="notification-panel__actions">
        <button class="text-button" type="button" data-mark-all-read ${unreadCount === 0 ? "disabled" : ""}>Mark all read</button>
        <button class="text-button text-button--danger" type="button" data-clear-notifications ${notifications.length === 0 ? "disabled" : ""}>Clear all</button>
      </div>
      <div class="notification-list" role="list">
        ${items || '<div class="notification-empty"><img src="assets/icons/bell.svg" alt=""><h3>You are all caught up</h3><p>New customer, lead, project and task activity will appear here.</p></div>'}
      </div>
      <div class="notification-panel__footer"><a href="settings.html#notificationSettingsForm" data-notification-settings>Notification settings</a></div>`;
  };

  render();
  document.addEventListener("notificationschanged", render);

  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const currentSettings = loadSettings();
    if (currentSettings.notificationSounds) playNotificationSound();
    render();
    setOpen(panel.hidden);
  });

  panel.addEventListener("click", (event) => {
    event.stopPropagation();
    if (event.target.closest("[data-close-notifications]")) {
      setOpen(false);
      button.focus();
      return;
    }
    if (event.target.closest("[data-mark-all-read]")) {
      notifications = notifications.map((item) => ({ ...item, read: true }));
      saveNotifications();
      render();
      return;
    }
    if (event.target.closest("[data-clear-notifications]")) {
      notifications = [];
      saveNotifications();
      render();
      return;
    }
    const itemButton = event.target.closest("[data-notification-id]");
    if (itemButton) {
      const id = itemButton.dataset.notificationId;
      notifications = notifications.map((item) => item.id === id ? { ...item, read: true } : item);
      saveNotifications();
      const href = itemButton.dataset.notificationHref;
      if (href) window.location.href = href;
      else render();
    }
  });

  document.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      setOpen(false);
      button.focus();
    }
  });
}

function initCommon() {
  const savedSettings = loadSettings();
  initProfileMenu(savedSettings);
  applySettings(savedSettings);
  refreshCurrentDate(savedSettings);

  if (window.matchMedia) {
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    systemTheme.addEventListener?.("change", () => {
      const currentSettings = loadSettings();
      if (currentSettings.theme === "system") applySettings(currentSettings);
    });
  }

  const menuButton = document.querySelector("#menuButton");
  const overlay = document.querySelector("#sidebarOverlay");
  if (menuButton) menuButton.addEventListener("click", () => setSidebarState(!document.body.classList.contains("sidebar-open")));
  if (overlay) overlay.addEventListener("click", () => setSidebarState(false));

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 900) setSidebarState(false);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("sidebar-open")) setSidebarState(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) setSidebarState(false);
  });

  initNotificationCenter();

  initDialogs();
  initGlobalSearch();
}

function initDialogs() {
  document.querySelectorAll("[data-dialog-target]").forEach((button) => {
    button.addEventListener("click", () => {
      const dialog = document.getElementById(button.dataset.dialogTarget);
      if (dialog && typeof dialog.showModal === "function") dialog.showModal();
    });
  });
  document.querySelectorAll("[data-dialog-close]").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog")?.close());
  });
  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      const rect = dialog.getBoundingClientRect();
      const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
      if (outside) dialog.close();
    });
  });
}

function initGlobalSearch() {
  const input = document.querySelector("#globalSearch");
  const clear = document.querySelector("#searchClear");
  if (!input || !clear) return;
  input.addEventListener("input", () => {
    clear.hidden = input.value.length === 0;
    document.dispatchEvent(new CustomEvent("appsearch", { detail: input.value.trim().toLowerCase() }));
  });
  clear.addEventListener("click", () => {
    input.value = "";
    clear.hidden = true;
    document.dispatchEvent(new CustomEvent("appsearch", { detail: "" }));
    input.focus();
  });
}

function renderStatCards(containerId, cards) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = cards.map((card) => `
    <article class="stat-card">
      <div class="stat-card__top">
        <span class="stat-card__icon stat-card__icon--${escapeHtml(card.color)}"><img src="${escapeHtml(card.icon)}" alt=""></span>
        <span class="stat-card__trend ${card.negative ? "negative" : ""}">${escapeHtml(card.trend)}</span>
      </div>
      <p class="stat-card__title">${escapeHtml(card.title)}</p>
      <p class="stat-card__value">${escapeHtml(card.value)}</p>
      <p class="stat-card__description">${escapeHtml(card.description)}</p>
    </article>
  `).join("");
}

function setTableEmpty(tableId, emptyId, isEmpty) {
  const table = document.getElementById(tableId);
  const empty = document.getElementById(emptyId);
  if (table) table.hidden = isEmpty;
  if (empty) empty.hidden = !isEmpty;
}

function initDashboard() {
  renderStatCards("statsGrid", [
    { title: "Total Customers", value: state.customers.length.toLocaleString("en-IN"), icon: "assets/icons/users.svg", color: "blue", trend: "+8.2%", description: "Active customer relationships" },
    { title: "Total Leads", value: state.leads.length.toLocaleString("en-IN"), icon: "assets/icons/target.svg", color: "green", trend: "+12.4%", description: "Leads across all pipeline stages" },
    { title: "Completed Projects", value: state.projects.filter((item) => item.status === "Completed").length.toLocaleString("en-IN"), icon: "assets/icons/check-circle.svg", color: "orange", trend: "+6.1%", description: "Projects completed successfully" },
    { title: "Pending Tasks", value: state.tasks.filter((item) => item.status !== "Done").length.toLocaleString("en-IN"), icon: "assets/icons/clock.svg", color: "red", trend: "-3.5%", negative: true, description: "Tasks still requiring attention" }
  ]);

  const performance = document.getElementById("performanceChart");
  if (performance) {
    performance.innerHTML = monthlyPerformance.map((item) => `
      <div class="performance-row">
        <span class="performance-row__label">${item.month}</span>
        <div class="performance-row__track"><div class="performance-row__bar" role="progressbar" aria-label="${item.month} performance" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${item.value}" data-width="${item.value}"></div></div>
        <span class="performance-row__value">${item.value}%</span>
      </div>
    `).join("");
    requestAnimationFrame(() => performance.querySelectorAll("[data-width]").forEach((bar) => { bar.style.width = `${bar.dataset.width}%`; }));
  }

  const activityList = document.getElementById("activityList");
  if (activityList) {
    activityList.innerHTML = recentActivities.map((item) => `
      <li class="activity-item"><span class="activity-item__icon"><img src="${item.icon}" alt=""></span><div><strong>${item.title}</strong><span>${item.time}</span></div></li>
    `).join("");
  }

  let searchTerm = "";
  const filter = document.getElementById("dashboardStatusFilter");
  const render = () => {
    const status = filter?.value || "all";
    const list = state.projects.filter((project) => {
      const matchesSearch = `${project.projectName} ${project.client}`.toLowerCase().includes(searchTerm);
      return matchesSearch && (status === "all" || project.status === status);
    }).slice(0, 7);
    renderProjectRows(list, "dashboardProjectsBody", false);
    setTableEmpty("dashboardProjectsTable", "dashboardEmptyState", list.length === 0);
  };
  document.addEventListener("appsearch", (event) => { searchTerm = event.detail; render(); });
  filter?.addEventListener("change", render);
  document.getElementById("dashboardReset")?.addEventListener("click", () => {
    const input = document.getElementById("globalSearch");
    if (input) input.value = "";
    if (filter) filter.value = "all";
    searchTerm = "";
    render();
  });
  render();
}

function renderProjectRows(list, bodyId, includeActions = true) {
  const body = document.getElementById(bodyId);
  if (!body) return;
  body.innerHTML = list.map((project) => `
    <tr>
      <td><span class="entity-name">${escapeHtml(project.projectName)}</span></td>
      <td>${escapeHtml(project.client)}</td>
      <td>${formatDate(project.startDate)}</td>
      <td>${formatDate(project.deadline)}</td>
      <td><span class="status-badge ${statusClass(project.status)}">${escapeHtml(project.status)}</span></td>
      ${includeActions ? `<td><div class="table-actions"><button class="table-action table-action--danger" type="button" data-delete-project="${project.id}">Delete</button></div></td>` : ""}
    </tr>
  `).join("");
}

function initCustomers() {
  const renderStats = () => renderStatCards("customerStats", [
    { title: "All Customers", value: state.customers.length, icon: "assets/icons/users.svg", color: "blue", trend: "+8.2%", description: "Total customer records" },
    { title: "Active", value: state.customers.filter((item) => item.status === "Active").length, icon: "assets/icons/check-circle.svg", color: "green", trend: "Healthy", description: "Currently active accounts" },
    { title: "Inactive", value: state.customers.filter((item) => item.status === "Inactive").length, icon: "assets/icons/clock.svg", color: "orange", trend: "Review", description: "Accounts needing follow-up" },
    { title: "Added This Month", value: state.customers.filter((item) => item.joined.startsWith("2026-07")).length, icon: "assets/icons/user-plus.svg", color: "red", trend: "+4", description: "New July customers" }
  ]);

  let searchTerm = "";
  const filter = document.getElementById("customerStatusFilter");
  const render = () => {
    renderStats();
    const status = filter?.value || "all";
    const list = state.customers.filter((customer) => `${customer.name} ${customer.company} ${customer.email}`.toLowerCase().includes(searchTerm) && (status === "all" || customer.status === status));
    const body = document.getElementById("customersTableBody");
    if (body) body.innerHTML = list.map((customer) => `
      <tr>
        <td><span class="entity-name">${escapeHtml(customer.name)}</span><span class="entity-subtitle">${escapeHtml(customer.email)}</span></td>
        <td>${escapeHtml(customer.company)}</td><td>${escapeHtml(customer.phone)}</td><td>${formatDate(customer.joined)}</td>
        <td><span class="status-badge ${statusClass(customer.status)}">${escapeHtml(customer.status)}</span></td>
        <td><div class="table-actions"><button class="table-action table-action--danger" type="button" data-delete-customer="${customer.id}">Delete</button></div></td>
      </tr>`).join("");
    setTableEmpty("customersTable", "customersEmptyState", list.length === 0);
  };

  document.addEventListener("appsearch", (event) => { searchTerm = event.detail; render(); });
  filter?.addEventListener("change", render);
  document.getElementById("customerForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const customer = { id: Date.now(), name: data.get("name").trim(), company: data.get("company").trim(), email: data.get("email").trim(), phone: data.get("phone").trim(), status: data.get("status"), joined: data.get("joined") };
    state.customers.unshift(customer);
    saveCollection("customers");
    addNotification({ title: "Customer added", message: `${customer.name} from ${customer.company} was added to the directory.`, icon: "assets/icons/user-plus.svg", href: "customers.html" });
    event.currentTarget.reset();
    document.getElementById("customerDialog")?.close();
    render();
    showToast("Customer added successfully.");
  });
  document.getElementById("customersTableBody")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete-customer]");
    if (!button || !confirmAction("Delete this customer?")) return;
    state.customers = state.customers.filter((item) => item.id !== Number(button.dataset.deleteCustomer));
    saveCollection("customers");
    render();
    showToast("Customer removed.");
  });
  render();
}

function initLeads() {
  const renderStats = () => renderStatCards("leadStats", [
    { title: "Total Leads", value: state.leads.length, icon: "assets/icons/target.svg", color: "blue", trend: "+12.4%", description: "All pipeline opportunities" },
    { title: "Qualified", value: state.leads.filter((item) => item.stage === "Qualified").length, icon: "assets/icons/check-circle.svg", color: "green", trend: "Ready", description: "Ready for proposal" },
    { title: "Won", value: state.leads.filter((item) => item.stage === "Won").length, icon: "assets/icons/trending-up.svg", color: "orange", trend: "+1", description: "Converted opportunities" },
    { title: "Pipeline Value", value: formatMoney(state.leads.filter((item) => !["Won", "Lost"].includes(item.stage)).reduce((sum, item) => sum + Number(item.value), 0)), icon: "assets/icons/chart.svg", color: "red", trend: "Live", description: "Open lead potential" }
  ]);
  let searchTerm = "";
  const filter = document.getElementById("leadStageFilter");
  const render = () => {
    renderStats();
    const stage = filter?.value || "all";
    const list = state.leads.filter((lead) => `${lead.name} ${lead.company} ${lead.email}`.toLowerCase().includes(searchTerm) && (stage === "all" || lead.stage === stage));
    const body = document.getElementById("leadsTableBody");
    if (body) body.innerHTML = list.map((lead) => `
      <tr><td><span class="entity-name">${escapeHtml(lead.name)}</span><span class="entity-subtitle">${escapeHtml(lead.email)}</span></td><td>${escapeHtml(lead.company)}</td><td>${escapeHtml(lead.source)}</td><td>${formatMoney(lead.value)}</td><td><span class="status-badge ${statusClass(lead.stage)}">${escapeHtml(lead.stage)}</span></td>
      <td><div class="table-actions">${lead.stage !== "Won" ? `<button class="table-action" type="button" data-convert-lead="${lead.id}">Mark won</button>` : ""}<button class="table-action table-action--danger" type="button" data-delete-lead="${lead.id}">Delete</button></div></td></tr>`).join("");
    setTableEmpty("leadsTable", "leadsEmptyState", list.length === 0);
  };
  document.addEventListener("appsearch", (event) => { searchTerm = event.detail; render(); });
  filter?.addEventListener("change", render);
  document.getElementById("leadForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lead = { id: Date.now(), name: data.get("name").trim(), company: data.get("company").trim(), email: data.get("email").trim(), source: data.get("source"), value: Number(data.get("value")), stage: data.get("stage") };
    state.leads.unshift(lead);
    saveCollection("leads");
    addNotification({ title: "New lead added", message: `${lead.name} from ${lead.company} entered the ${lead.stage} stage.`, icon: "assets/icons/target.svg", href: "leads.html", preferenceKey: "leadAlerts" });
    event.currentTarget.reset(); document.getElementById("leadDialog")?.close(); render(); showToast("Lead added successfully.");
  });
  document.getElementById("leadsTableBody")?.addEventListener("click", (event) => {
    const convert = event.target.closest("[data-convert-lead]");
    const remove = event.target.closest("[data-delete-lead]");
    if (convert) {
      const lead = state.leads.find((item) => item.id === Number(convert.dataset.convertLead));
      if (lead) {
        lead.stage = "Won";
        saveCollection("leads");
        addNotification({ title: "Lead converted", message: `${lead.name} from ${lead.company} was marked as won.`, icon: "assets/icons/trending-up.svg", href: "leads.html", preferenceKey: "leadAlerts" });
      }
      render(); showToast("Lead marked as won.");
    }
    if (remove && confirmAction("Delete this lead?")) { state.leads = state.leads.filter((item) => item.id !== Number(remove.dataset.deleteLead)); saveCollection("leads"); render(); showToast("Lead removed."); }
  });
  render();
}

function initProjects() {
  const renderStats = () => renderStatCards("projectStats", [
    { title: "All Projects", value: state.projects.length, icon: "assets/icons/folder.svg", color: "blue", trend: "+2", description: "Complete project portfolio" },
    { title: "In Progress", value: state.projects.filter((item) => item.status === "In Progress").length, icon: "assets/icons/clock.svg", color: "green", trend: "Active", description: "Currently being delivered" },
    { title: "Completed", value: state.projects.filter((item) => item.status === "Completed").length, icon: "assets/icons/check-circle.svg", color: "orange", trend: "+1", description: "Successfully delivered" },
    { title: "At Risk", value: state.projects.filter((item) => ["On Hold", "Cancelled"].includes(item.status)).length, icon: "assets/icons/calendar.svg", color: "red", trend: "Review", negative: true, description: "On hold or cancelled" }
  ]);
  let searchTerm = "";
  const filter = document.getElementById("projectStatusFilter");
  const render = () => {
    renderStats();
    const status = filter?.value || "all";
    const list = state.projects.filter((project) => `${project.projectName} ${project.client}`.toLowerCase().includes(searchTerm) && (status === "all" || project.status === status));
    renderProjectRows(list, "projectsTableBody", true);
    setTableEmpty("projectsTable", "projectsEmptyState", list.length === 0);
  };
  document.addEventListener("appsearch", (event) => { searchTerm = event.detail; render(); });
  filter?.addEventListener("change", render);
  document.getElementById("projectForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const project = { id: Date.now(), projectName: data.get("projectName").trim(), client: data.get("client").trim(), startDate: data.get("startDate"), deadline: data.get("deadline"), status: data.get("status") };
    state.projects.unshift(project);
    saveCollection("projects");
    addNotification({ title: "Project created", message: `${project.projectName} for ${project.client} was added.`, icon: "assets/icons/folder.svg", href: "projects.html", preferenceKey: "projectUpdates" });
    event.currentTarget.reset(); document.getElementById("projectDialog")?.close(); render(); showToast("Project added successfully.");
  });
  document.getElementById("projectsTableBody")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete-project]");
    if (!button || !confirmAction("Delete this project?")) return;
    state.projects = state.projects.filter((item) => item.id !== Number(button.dataset.deleteProject)); saveCollection("projects"); render(); showToast("Project removed.");
  });
  render();
}

function initTasks() {
  const renderStats = () => renderStatCards("taskStats", [
    { title: "All Tasks", value: state.tasks.length, icon: "assets/icons/check-square.svg", color: "blue", trend: "+5", description: "Tasks across the team" },
    { title: "Pending", value: state.tasks.filter((item) => item.status === "Pending").length, icon: "assets/icons/clock.svg", color: "green", trend: "Open", description: "Waiting to be started" },
    { title: "In Progress", value: state.tasks.filter((item) => item.status === "In Progress").length, icon: "assets/icons/trending-up.svg", color: "orange", trend: "Active", description: "Currently in progress" },
    { title: "Overdue", value: state.tasks.filter((item) => item.status === "Overdue").length, icon: "assets/icons/calendar.svg", color: "red", trend: "Urgent", negative: true, description: "Needs immediate attention" }
  ]);
  let searchTerm = "";
  const statusFilter = document.getElementById("taskStatusFilter");
  const priorityFilter = document.getElementById("taskPriorityFilter");
  const render = () => {
    renderStats();
    const status = statusFilter?.value || "all";
    const priority = priorityFilter?.value || "all";
    const list = state.tasks.filter((task) => `${task.title} ${task.assignee}`.toLowerCase().includes(searchTerm) && (status === "all" || task.status === status) && (priority === "all" || task.priority === priority));
    const body = document.getElementById("tasksTableBody");
    if (body) body.innerHTML = list.map((task) => `
      <tr><td><span class="entity-name">${escapeHtml(task.title)}</span></td><td>${escapeHtml(task.assignee)}</td><td>${formatDate(task.dueDate)}</td><td><span class="priority-badge priority-${task.priority.toLowerCase()}">${escapeHtml(task.priority)}</span></td><td><span class="status-badge ${statusClass(task.status)}">${escapeHtml(task.status)}</span></td>
      <td><div class="table-actions">${task.status !== "Done" ? `<button class="table-action" type="button" data-complete-task="${task.id}">Complete</button>` : ""}<button class="table-action table-action--danger" type="button" data-delete-task="${task.id}">Delete</button></div></td></tr>`).join("");
    setTableEmpty("tasksTable", "tasksEmptyState", list.length === 0);
  };
  document.addEventListener("appsearch", (event) => { searchTerm = event.detail; render(); });
  statusFilter?.addEventListener("change", render); priorityFilter?.addEventListener("change", render);
  document.getElementById("taskForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const task = { id: Date.now(), title: data.get("title").trim(), assignee: data.get("assignee").trim(), dueDate: data.get("dueDate"), priority: data.get("priority"), status: data.get("status") };
    state.tasks.unshift(task);
    saveCollection("tasks");
    addNotification({ title: "Task created", message: `${task.title} was assigned to ${task.assignee}.`, icon: "assets/icons/check-square.svg", href: "tasks.html", preferenceKey: "taskReminders" });
    event.currentTarget.reset(); document.getElementById("taskDialog")?.close(); render(); showToast("Task added successfully.");
  });
  document.getElementById("tasksTableBody")?.addEventListener("click", (event) => {
    const complete = event.target.closest("[data-complete-task]"); const remove = event.target.closest("[data-delete-task]");
    if (complete) {
      const task = state.tasks.find((item) => item.id === Number(complete.dataset.completeTask));
      if (task) {
        task.status = "Done";
        saveCollection("tasks");
        addNotification({ title: "Task completed", message: `${task.title} was marked as done.`, icon: "assets/icons/check-circle.svg", href: "tasks.html", preferenceKey: "taskReminders" });
      }
      render(); showToast("Task completed.");
    }
    if (remove && confirmAction("Delete this task?")) { state.tasks = state.tasks.filter((item) => item.id !== Number(remove.dataset.deleteTask)); saveCollection("tasks"); render(); showToast("Task removed."); }
  });
  render();
}

function initReports() {
  const period = document.getElementById("reportPeriod");
  const render = () => {
    const data = revenueSets[period?.value || "quarter"];
    const total = data.reduce((sum, item) => sum + item.value, 0);
    const average = Math.round(total / data.length);
    renderStatCards("reportStats", [
      { title: "Revenue", value: formatMoney(total), icon: "assets/icons/chart.svg", color: "blue", trend: "+14.8%", description: "Revenue in selected period" },
      { title: "Average / Month", value: formatMoney(average), icon: "assets/icons/trending-up.svg", color: "green", trend: "+6.3%", description: "Average monthly revenue" },
      { title: "Win Rate", value: `${Math.round((state.leads.filter((item) => item.stage === "Won").length / Math.max(state.leads.length, 1)) * 100)}%`, icon: "assets/icons/target.svg", color: "orange", trend: "Pipeline", description: "Lead conversion rate" },
      { title: "Completion Rate", value: `${Math.round((state.projects.filter((item) => item.status === "Completed").length / Math.max(state.projects.length, 1)) * 100)}%`, icon: "assets/icons/check-circle.svg", color: "red", trend: "Projects", description: "Completed project share" }
    ]);
    const max = Math.max(...data.map((item) => item.value));
    const chart = document.getElementById("revenueChart");
    if (chart) chart.innerHTML = data.map((item) => `<div class="revenue-column"><span class="revenue-value">${formatMoney(item.value)}</span><div class="revenue-bar-wrap"><div class="revenue-bar" style="height:${Math.max(4, (item.value / max) * 100)}%" title="${item.label}: ${formatMoney(item.value)}"></div></div><span class="revenue-label">${item.label}</span></div>`).join("");

    const counts = ["New", "In Progress", "Completed", "On Hold", "Cancelled"].map((status) => ({ status, count: state.projects.filter((item) => item.status === status).length }));
    const distribution = document.getElementById("projectDistribution");
    if (distribution) distribution.innerHTML = counts.map((item) => `<div class="distribution-item"><div class="distribution-item__top"><span>${item.status}</span><span>${item.count}</span></div><div class="distribution-track"><div class="distribution-bar" style="width:${(item.count / Math.max(state.projects.length, 1)) * 100}%"></div></div></div>`).join("");
  };
  period?.addEventListener("change", render);
  document.getElementById("exportReport")?.addEventListener("click", () => {
    const rows = [["Project Name", "Client", "Start Date", "Deadline", "Status"], ...state.projects.map((item) => [item.projectName, item.client, item.startDate, item.deadline, item.status])];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "it-cyber-project-report.csv";
    link.click();
    URL.revokeObjectURL(link.href);
    showToast("Project report downloaded.");
  });
  render();
}

function loadSettings() {
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(`${STORAGE_PREFIX}settings`) || "{}") };
  } catch (error) {
    return { ...DEFAULT_SETTINGS };
  }
}

function setFormControl(form, name, value) {
  const control = form?.elements?.namedItem(name);
  if (!control) return;
  if (typeof RadioNodeList !== "undefined" && control instanceof RadioNodeList) {
    control.value = String(value);
  } else if (control.type === "checkbox") {
    control.checked = Boolean(value);
  } else {
    control.value = value ?? "";
  }
}

function readFormValues(form, names) {
  const data = new FormData(form);
  return names.reduce((result, name) => {
    result[name] = String(data.get(name) ?? "").trim();
    return result;
  }, {});
}

function updateSettingsStatus(message = "All changes are saved locally") {
  const status = document.getElementById("settingsSaveStatus");
  if (!status) return;
  status.textContent = message;
  clearTimeout(updateSettingsStatus.timer);
  updateSettingsStatus.timer = window.setTimeout(() => { status.textContent = "All changes are saved locally"; }, 2400);
}

function populateSettingsForms(settings) {
  const profileForm = document.getElementById("profileSettingsForm");
  const businessForm = document.getElementById("businessSettingsForm");
  const appearanceForm = document.getElementById("appearanceSettingsForm");
  const regionalForm = document.getElementById("regionalSettingsForm");
  const notificationForm = document.getElementById("notificationSettingsForm");
  const securityForm = document.getElementById("securityPreferencesForm");

  ["fullName", "email", "role", "profilePhone", "jobTitle", "bio"].forEach((name) => setFormControl(profileForm, name, settings[name]));
  ["company", "businessEmail", "phone", "website", "taxId", "address", "city", "country"].forEach((name) => setFormControl(businessForm, name, settings[name]));
  ["theme", "accentColor", "density", "fontSize", "showWelcome", "reduceMotion", "confirmDelete"].forEach((name) => setFormControl(appearanceForm, name, settings[name]));
  ["locale", "timezone", "currency", "dateFormat"].forEach((name) => setFormControl(regionalForm, name, settings[name]));
  ["emailAlerts", "taskReminders", "leadAlerts", "projectUpdates", "weeklyReport", "notificationSounds", "browserNotifications"].forEach((name) => setFormControl(notificationForm, name, settings[name]));
  ["twoFactorEnabled", "sessionTimeout", "loginAlerts"].forEach((name) => setFormControl(securityForm, name, settings[name]));
}

function initSettingsMenu() {
  const links = [...document.querySelectorAll(".settings-menu__link")];
  const sections = links.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  links.forEach((link) => link.addEventListener("click", () => {
    links.forEach((item) => item.classList.toggle("active", item === link));
  }));
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`));
  }, { rootMargin: "-20% 0px -65% 0px", threshold: [0.05, 0.25, 0.5] });
  sections.forEach((section) => observer.observe(section));
}

function getAppearancePreviewValues(form) {
  const data = new FormData(form);
  return {
    theme: data.get("theme") || "light",
    accentColor: data.get("accentColor") || "blue",
    density: data.get("density") || "comfortable",
    fontSize: data.get("fontSize") || "medium",
    showWelcome: form.elements.showWelcome.checked,
    reduceMotion: form.elements.reduceMotion.checked,
    confirmDelete: form.elements.confirmDelete.checked
  };
}

function updateRegionalPreview(form) {
  const preview = document.getElementById("regionalFormatPreview");
  if (!form || !preview) return;
  const data = new FormData(form);
  const previewSettings = {
    ...loadSettings(),
    locale: data.get("locale"),
    timezone: data.get("timezone"),
    currency: data.get("currency"),
    dateFormat: data.get("dateFormat")
  };
  preview.textContent = `${formatDate("2026-07-28", previewSettings)} · ${formatMoney(12500, previewSettings)}`;
}

function updateStorageSummary() {
  const element = document.getElementById("storageSummary");
  if (!element) return;
  const counts = {
    customers: state.customers.length,
    leads: state.leads.length,
    projects: state.projects.length,
    tasks: state.tasks.length
  };
  const bytes = new Blob([JSON.stringify({ counts, settings: loadSettings(), state })]).size;
  element.textContent = `${counts.customers} customers · ${counts.leads} leads · ${counts.projects} projects · ${counts.tasks} tasks · approximately ${(bytes / 1024).toFixed(1)} KB stored in this browser`;
}

function downloadJson(filename, payload) {
  const link = document.createElement("a");
  const objectUrl = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }));
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(objectUrl);
}

function initSettings() {
  let settings = loadSettings();
  populateSettingsForms(settings);
  initSettingsMenu();
  updateStorageSummary();

  const profileForm = document.getElementById("profileSettingsForm");
  const businessForm = document.getElementById("businessSettingsForm");
  const appearanceForm = document.getElementById("appearanceSettingsForm");
  const regionalForm = document.getElementById("regionalSettingsForm");
  const notificationForm = document.getElementById("notificationSettingsForm");
  const securityForm = document.getElementById("securityPreferencesForm");
  const passwordForm = document.getElementById("changePasswordForm");
  const avatarPreview = document.getElementById("avatarPreview");
  const bio = document.getElementById("settingsBio");
  const bioCount = document.getElementById("bioCharacterCount");

  const refreshProfilePreview = () => {
    if (avatarPreview) avatarPreview.textContent = getInitials(profileForm?.elements.fullName.value);
    if (bioCount) bioCount.textContent = String(bio?.value.length || 0);
  };
  profileForm?.elements.fullName.addEventListener("input", refreshProfilePreview);
  bio?.addEventListener("input", refreshProfilePreview);
  refreshProfilePreview();

  profileForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    settings = persistSettings(readFormValues(event.currentTarget, ["fullName", "email", "role", "profilePhone", "jobTitle", "bio"]));
    refreshProfilePreview();
    updateSettingsStatus("Profile saved");
    showToast("Profile settings saved.");
  });
  document.getElementById("resetProfileForm")?.addEventListener("click", () => {
    settings = loadSettings();
    populateSettingsForms(settings);
    refreshProfilePreview();
    showToast("Saved profile values restored.");
  });

  businessForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    settings = persistSettings(readFormValues(event.currentTarget, ["company", "businessEmail", "phone", "website", "taxId", "address", "city", "country"]));
    updateSettingsStatus("Business details saved");
    showToast("Business details saved.");
  });

  appearanceForm?.addEventListener("input", () => applySettings({ ...settings, ...getAppearancePreviewValues(appearanceForm) }));
  appearanceForm?.addEventListener("change", () => applySettings({ ...settings, ...getAppearancePreviewValues(appearanceForm) }));
  appearanceForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    settings = persistSettings(getAppearancePreviewValues(event.currentTarget));
    updateSettingsStatus("Appearance saved");
    showToast("Appearance settings saved.");
  });
  document.getElementById("restoreAppearancePreview")?.addEventListener("click", () => {
    settings = loadSettings();
    populateSettingsForms(settings);
    applySettings(settings);
    showToast("Appearance preview cancelled.");
  });

  regionalForm?.addEventListener("change", () => updateRegionalPreview(regionalForm));
  regionalForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    settings = persistSettings(readFormValues(event.currentTarget, ["locale", "timezone", "currency", "dateFormat"]));
    updateRegionalPreview(event.currentTarget);
    updateSettingsStatus("Regional settings saved");
    showToast("Regional settings saved.");
  });
  updateRegionalPreview(regionalForm);

  notificationForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    settings = persistSettings({
      emailAlerts: form.elements.emailAlerts.checked,
      taskReminders: form.elements.taskReminders.checked,
      leadAlerts: form.elements.leadAlerts.checked,
      projectUpdates: form.elements.projectUpdates.checked,
      weeklyReport: form.elements.weeklyReport.checked,
      notificationSounds: form.elements.notificationSounds.checked,
      browserNotifications: form.elements.browserNotifications.checked
    });
    updateSettingsStatus("Notifications saved");
    showToast("Notification preferences saved.");
  });

  const updateBrowserNotificationStatus = () => {
    const status = document.getElementById("browserNotificationStatus");
    const enableButton = document.getElementById("enableBrowserNotifications");
    const testButton = document.getElementById("testBrowserNotification");
    if (!status) return;
    if (!("Notification" in window)) {
      status.textContent = "Not supported by this browser.";
      if (enableButton) enableButton.disabled = true;
      if (testButton) testButton.disabled = true;
      return;
    }
    if (!window.isSecureContext) {
      status.textContent = "Requires HTTPS or localhost.";
      if (enableButton) enableButton.disabled = true;
      if (testButton) testButton.disabled = true;
      return;
    }
    status.textContent = Notification.permission === "granted" ? "Permission granted." : Notification.permission === "denied" ? "Permission blocked in browser settings." : "Permission not requested.";
    if (enableButton) enableButton.disabled = Notification.permission === "denied";
    if (testButton) testButton.disabled = Notification.permission !== "granted";
  };

  document.getElementById("enableBrowserNotifications")?.addEventListener("click", async () => {
    if (!canUseBrowserNotifications()) { showToast("Browser alerts require HTTPS or localhost in a supported browser."); return; }
    const permission = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
    if (permission === "granted") {
      const form = document.getElementById("notificationSettingsForm");
      if (form?.elements.browserNotifications) form.elements.browserNotifications.checked = true;
      settings = persistSettings({ browserNotifications: true });
      const item = addNotification({ title: "Browser alerts enabled", message: "IT Cyber can now show important alerts on this device.", icon: "assets/icons/bell.svg", href: "settings.html#notificationSettingsForm", browser: false });
      sendBrowserNotification(item);
      showToast("Browser notifications enabled.");
    } else {
      showToast("Browser notification permission was not granted.");
    }
    updateBrowserNotificationStatus();
  });

  document.getElementById("testBrowserNotification")?.addEventListener("click", () => {
    const item = addNotification({ title: "IT Cyber test notification", message: "Your notification system is working correctly.", icon: "assets/icons/check-circle.svg", href: "index.html", browser: false });
    const sent = sendBrowserNotification(item);
    showToast(sent ? "Test notification sent." : "In-app notification added. Enable browser alerts to show a system notification.");
  });
  updateBrowserNotificationStatus();

  securityForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    settings = persistSettings({
      twoFactorEnabled: form.elements.twoFactorEnabled.checked,
      sessionTimeout: form.elements.sessionTimeout.value,
      loginAlerts: form.elements.loginAlerts.value
    });
    updateSettingsStatus("Security preferences saved");
    showToast("Security preferences saved.");
  });
  document.getElementById("signOutSessions")?.addEventListener("click", () => {
    if (!confirmAction("Sign out all other demo sessions?")) return;
    showToast("Other demo sessions have been signed out.");
  });

  document.getElementById("showPasswords")?.addEventListener("change", (event) => {
    passwordForm?.querySelectorAll("#currentPassword, #newPassword, #confirmPassword").forEach((input) => {
      input.type = event.currentTarget.checked ? "text" : "password";
    });
  });
  passwordForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const current = String(data.get("currentPassword") || "");
    const next = String(data.get("newPassword") || "");
    const confirmation = String(data.get("confirmPassword") || "");
    if (next.length < 8) { showToast("New password must contain at least 8 characters."); return; }
    if (next !== confirmation) { showToast("New password and confirmation do not match."); return; }
    if (current === next) { showToast("New password must be different from the current password."); return; }
    event.currentTarget.reset();
    event.currentTarget.querySelectorAll("#currentPassword, #newPassword, #confirmPassword").forEach((input) => { input.type = "password"; });
    showToast("Password change validated. No password was stored in this frontend demo.");
  });

  document.getElementById("exportWorkspaceData")?.addEventListener("click", () => {
    downloadJson("it-cyber-workspace-backup.json", {
      application: "IT Cyber Business Suite",
      version: 1,
      exportedAt: new Date().toISOString(),
      data: { customers: state.customers, leads: state.leads, projects: state.projects, tasks: state.tasks },
      settings: loadSettings(),
      notifications,
      n8nConfiguration: { ...loadN8nConfig(), apiKey: "", rememberApiKey: false }
    });
    showToast("Workspace backup downloaded.");
  });

  document.getElementById("importWorkspaceFile")?.addEventListener("change", async (event) => {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    try {
      const payload = JSON.parse(await file.text());
      const incoming = payload.data || payload;
      const valid = ["customers", "leads", "projects", "tasks"].every((key) => Array.isArray(incoming[key]));
      if (!valid) throw new Error("Invalid backup structure");
      if (!confirmAction("Import this backup and replace the current workspace data?")) { event.currentTarget.value = ""; return; }
      ["customers", "leads", "projects", "tasks"].forEach((key) => localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(incoming[key])));
      if (payload.settings && typeof payload.settings === "object") localStorage.setItem(`${STORAGE_PREFIX}settings`, JSON.stringify({ ...DEFAULT_SETTINGS, ...payload.settings }));
      if (Array.isArray(payload.notifications)) localStorage.setItem(NOTIFICATION_STORAGE_KEY, JSON.stringify(payload.notifications));
      showToast("Workspace imported successfully. Reloading page.");
      window.setTimeout(() => window.location.reload(), 700);
    } catch (error) {
      event.currentTarget.value = "";
      showToast("Import failed. Choose a valid Vertex JSON backup.");
    }
  });

  document.getElementById("resetSettingsOnly")?.addEventListener("click", () => {
    if (!confirmAction("Reset all profile, appearance and preference settings?")) return;
    localStorage.removeItem(`${STORAGE_PREFIX}settings`);
    showToast("Settings reset. Reloading page.");
    window.setTimeout(() => window.location.reload(), 700);
  });

  document.getElementById("resetDemoData")?.addEventListener("click", () => {
    if (!confirmAction("Reset all customers, leads, projects, tasks and settings to the original demo data?")) return;
    ["customers", "leads", "projects", "tasks", "settings", "notifications"].forEach((key) => localStorage.removeItem(`${STORAGE_PREFIX}${key}`));
    localStorage.removeItem(N8N_CONFIG_KEY);
    localStorage.removeItem(N8N_LOG_KEY);
    sessionStorage.removeItem(N8N_SESSION_KEY);
    showToast("All demo data reset. Reloading page.");
    window.setTimeout(() => window.location.reload(), 700);
  });
}

function populateProfilePage(settings = loadSettings()) {
  const form = document.getElementById("profilePageForm");
  ["fullName", "email", "role", "jobTitle", "profilePhone", "city", "country", "bio"].forEach((name) => setFormControl(form, name, settings[name]));
  const bioCount = document.getElementById("profileBioCount");
  if (bioCount) bioCount.textContent = String(form?.elements.bio?.value.length || 0);
  applySettings(settings);
}

function initProfile() {
  let settings = loadSettings();
  populateProfilePage(settings);

  const counts = {
    profileCustomersCount: state.customers.length,
    profileProjectsCount: state.projects.length,
    profileTasksCount: state.tasks.length
  };
  Object.entries(counts).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value.toLocaleString(getSettingsLocale(settings));
  });

  const form = document.getElementById("profilePageForm");
  const avatarInput = document.getElementById("profileAvatarInput");
  const removeAvatar = document.getElementById("removeProfileAvatar");
  const bio = form?.elements.bio;

  form?.elements.fullName?.addEventListener("input", () => {
    const previewSettings = { ...settings, fullName: form.elements.fullName.value };
    applySettings(previewSettings);
  });
  bio?.addEventListener("input", () => {
    const count = document.getElementById("profileBioCount");
    if (count) count.textContent = String(bio.value.length);
  });

  avatarInput?.addEventListener("change", () => {
    const file = avatarInput.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      avatarInput.value = "";
      showToast("Choose a valid image file.");
      return;
    }
    if (file.size > 1024 * 1024) {
      avatarInput.value = "";
      showToast("Profile photo must be smaller than 1 MB.");
      return;
    }
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      settings = persistSettings({ avatarDataUrl: String(reader.result || "") });
      applySettings(settings);
      avatarInput.value = "";
      showToast("Profile photo updated.");
    });
    reader.readAsDataURL(file);
  });

  removeAvatar?.addEventListener("click", () => {
    if (!settings.avatarDataUrl) {
      showToast("No profile photo is currently saved.");
      return;
    }
    settings = persistSettings({ avatarDataUrl: "" });
    applySettings(settings);
    showToast("Profile photo removed.");
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    settings = persistSettings(readFormValues(event.currentTarget, ["fullName", "email", "role", "jobTitle", "profilePhone", "city", "country", "bio"]));
    populateProfilePage(settings);
    showToast("Profile updated successfully.");
  });

  document.getElementById("resetProfilePageForm")?.addEventListener("click", () => {
    settings = loadSettings();
    populateProfilePage(settings);
    showToast("Saved profile values restored.");
  });

  document.querySelectorAll(".profile-option-card [data-sign-out]").forEach((button) => button.addEventListener("click", signOutUser));

  if (window.location.hash === "#edit-profile") {
    window.setTimeout(() => document.getElementById("profileFullName")?.focus(), 250);
  }
}

function initLogin() {
  const settings = loadSettings();
  applySettings(settings);
  const form = document.getElementById("loginForm");
  const email = document.getElementById("loginEmail");
  const password = document.getElementById("loginPassword");
  const toggle = document.getElementById("toggleLoginPassword");
  if (email) email.value = settings.email || DEFAULT_SETTINGS.email;

  toggle?.addEventListener("click", () => {
    const show = password.type === "password";
    password.type = show ? "text" : "password";
    toggle.textContent = show ? "Hide" : "Show";
    toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    try {
      localStorage.removeItem(`${STORAGE_PREFIX}signed_out`);
    } catch (error) {
      /* Navigation still works if browser storage is unavailable. */
    }
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("returnTo") || "index.html";
    const allowed = ["index.html", "customers.html", "leads.html", "projects.html", "tasks.html", "reports.html", "settings.html", "profile.html", "n8n-config.html"];
    window.location.href = allowed.includes(requested) ? requested : "index.html";
  });
}

const N8N_CONFIG_KEY = `${STORAGE_PREFIX}n8n_config`;
const N8N_LOG_KEY = `${STORAGE_PREFIX}n8n_logs`;
const N8N_SESSION_KEY = `${STORAGE_PREFIX}n8n_session_api_key`;

const DEFAULT_N8N_CONFIG = {
  connectionName: "Primary automation",
  hostingType: "cloud",
  connectionMode: "direct",
  proxyPath: "/.netlify/functions/n8n-proxy",
  instanceUrl: "",
  apiBasePath: "/api/v1",
  requestTimeout: "10000",
  rememberApiKey: false,
  apiKey: "",
  testWebhookUrl: "",
  productionWebhookUrl: "",
  webhookMethod: "POST",
  webhookTarget: "test",
  webhookHeaderName: "",
  publicDomain: "",
  protocol: "https",
  port: "5678",
  timezone: "Asia/Kolkata",
  lastApiStatus: "idle",
  lastApiCheckedAt: ""
};

function loadN8nConfig() {
  let stored = {};
  try { stored = JSON.parse(localStorage.getItem(N8N_CONFIG_KEY) || "{}"); } catch (error) { stored = {}; }
  let sessionKey = "";
  try { sessionKey = sessionStorage.getItem(N8N_SESSION_KEY) || ""; } catch (error) { sessionKey = ""; }
  return { ...DEFAULT_N8N_CONFIG, ...stored, apiKey: stored.apiKey || sessionKey || "" };
}

function saveN8nConfig(config) {
  const merged = { ...loadN8nConfig(), ...config };
  const key = String(merged.apiKey || "");
  const safeForLocalStorage = { ...merged, apiKey: merged.rememberApiKey ? key : "" };
  try {
    localStorage.setItem(N8N_CONFIG_KEY, JSON.stringify(safeForLocalStorage));
    if (merged.rememberApiKey) sessionStorage.removeItem(N8N_SESSION_KEY);
    else if (key) sessionStorage.setItem(N8N_SESSION_KEY, key);
    else sessionStorage.removeItem(N8N_SESSION_KEY);
  } catch (error) {
    showToast("Browser storage is unavailable. The n8n configuration was not saved.");
  }
  return merged;
}

function normalizeN8nBaseUrl(value) {
  return String(value || "").trim().replace(/\/+$/, "");
}

function normalizeN8nPath(value, fallback = "/api/v1") {
  const path = String(value || fallback).trim() || fallback;
  return path.startsWith("/") ? path.replace(/\/+$/, "") : `/${path.replace(/\/+$/, "")}`;
}

function getN8nFormConfig(form) {
  return {
    connectionName: form.elements.connectionName.value.trim(),
    hostingType: form.elements.hostingType.value,
    connectionMode: form.elements.connectionMode.value,
    proxyPath: form.elements.proxyPath.value.trim() || DEFAULT_N8N_CONFIG.proxyPath,
    instanceUrl: normalizeN8nBaseUrl(form.elements.instanceUrl.value),
    apiBasePath: normalizeN8nPath(form.elements.apiBasePath.value),
    requestTimeout: form.elements.requestTimeout.value,
    apiKey: form.elements.apiKey.value.trim(),
    rememberApiKey: form.elements.rememberApiKey.checked
  };
}

function validateN8nUrl(value, label, allowRelative = false) {
  const raw = String(value || "").trim();
  if (allowRelative && raw.startsWith("/")) return raw;
  try {
    const url = new URL(raw);
    if (!["http:", "https:"].includes(url.protocol)) throw new Error("Unsupported protocol");
    return url.toString().replace(/\/$/, "");
  } catch (error) {
    throw new Error(`${label} must be a valid HTTP or HTTPS URL.`);
  }
}

async function copyText(value, successMessage = "Copied to clipboard.") {
  try {
    await navigator.clipboard.writeText(String(value || ""));
    showToast(successMessage);
  } catch (error) {
    const textarea = document.createElement("textarea");
    textarea.value = String(value || "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
    showToast(successMessage);
  }
}

function getN8nLogs() {
  try {
    const logs = JSON.parse(localStorage.getItem(N8N_LOG_KEY) || "[]");
    return Array.isArray(logs) ? logs : [];
  } catch (error) {
    return [];
  }
}

function addN8nLog(type, title, detail) {
  const logs = [{ id: Date.now(), type, title, detail, time: new Date().toISOString() }, ...getN8nLogs()].slice(0, 12);
  try { localStorage.setItem(N8N_LOG_KEY, JSON.stringify(logs)); } catch (error) { /* Log persistence is optional. */ }
  renderN8nLogs();
}

function renderN8nLogs() {
  const container = document.getElementById("n8nLogList");
  if (!container) return;
  const logs = getN8nLogs();
  if (!logs.length) {
    container.innerHTML = '<p class="empty-helper">No connection tests yet.</p>';
    return;
  }
  container.innerHTML = logs.map((log) => `
    <article class="n8n-log-item n8n-log-item--${escapeHtml(log.type)}">
      <span class="n8n-log-item__dot" aria-hidden="true"></span>
      <div><strong>${escapeHtml(log.title)}</strong><span>${escapeHtml(log.detail)}</span></div>
      <time datetime="${escapeHtml(log.time)}">${escapeHtml(new Intl.DateTimeFormat(getSettingsLocale(), { dateStyle: "medium", timeStyle: "short" }).format(new Date(log.time)))}</time>
    </article>
  `).join("");
}

function setN8nResult(type, title, message) {
  const result = document.getElementById("n8nConnectionResult");
  if (!result) return;
  result.className = `n8n-test-result${type ? ` n8n-test-result--${type}` : ""}`;
  const icon = type === "success" ? "✓" : type === "error" ? "!" : type === "loading" ? "…" : "i";
  result.innerHTML = `<span class="n8n-result-icon">${icon}</span><div><strong>${escapeHtml(title)}</strong><p>${escapeHtml(message)}</p></div>`;
}

function updateN8nBadge(status, text) {
  const badge = document.getElementById("n8nConnectionBadge");
  if (!badge) return;
  badge.className = `connection-badge connection-badge--${status}`;
  badge.innerHTML = `<span></span>${escapeHtml(text)}`;
}

function updateN8nOverview(config = loadN8nConfig()) {
  const instance = document.getElementById("n8nOverviewInstance");
  const type = document.getElementById("n8nOverviewType");
  const api = document.getElementById("n8nOverviewApi");
  const apiTime = document.getElementById("n8nOverviewApiTime");
  const webhook = document.getElementById("n8nOverviewWebhook");
  if (instance) instance.textContent = config.instanceUrl ? config.connectionName || "Configured instance" : "Not configured";
  if (type) type.textContent = config.instanceUrl ? `${config.hostingType.replace("-", " ")} · ${config.connectionMode === "netlify" ? "secure proxy" : "direct browser"}` : "Cloud or self-hosted";
  if (api) api.textContent = config.lastApiStatus === "success" ? "Connected" : config.lastApiStatus === "error" ? "Test failed" : "Not tested";
  if (apiTime) apiTime.textContent = config.lastApiCheckedAt ? `Checked ${new Intl.DateTimeFormat(getSettingsLocale(), { dateStyle: "medium", timeStyle: "short" }).format(new Date(config.lastApiCheckedAt))}` : "No test completed";
  if (webhook) webhook.textContent = config.productionWebhookUrl ? "Production ready" : config.testWebhookUrl ? "Test URL saved" : "Not configured";
  if (config.lastApiStatus === "success") updateN8nBadge("success", "Connected");
  else if (config.lastApiStatus === "error") updateN8nBadge("error", "Needs attention");
  else if (config.instanceUrl) updateN8nBadge("warning", "Configured");
  else updateN8nBadge("idle", "Not configured");
}

function n8nRequestErrorMessage(error) {
  if (error?.name === "AbortError") return "The request timed out. Check the instance URL, network and timeout setting.";
  if (error instanceof TypeError) return "The browser could not read the response. The instance may be offline, blocked by CORS, using an invalid SSL certificate, or inaccessible from this network. Try Secure Netlify Function mode for API tests.";
  return error?.message || "The request failed.";
}

async function fetchWithTimeout(url, options, timeoutMs) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), Number(timeoutMs) || 10000);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    window.clearTimeout(timeout);
  }
}

async function runN8nConnectionTest(action, config) {
  if (!config.instanceUrl) throw new Error("Enter the n8n instance URL first.");
  validateN8nUrl(config.instanceUrl, "Instance URL");
  const timeoutMs = Number(config.requestTimeout) || 10000;

  if (config.connectionMode === "netlify") {
    const proxyPath = validateN8nUrl(config.proxyPath, "Proxy endpoint", true);
    const response = await fetchWithTimeout(proxyPath, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ action, timeoutMs })
    }, timeoutMs + 1500);
    const data = await response.json().catch(() => ({}));
    if (!response.ok || data.ok === false) throw new Error(data.error || `Proxy returned HTTP ${response.status}.`);
    return { status: data.status || response.status, data: data.data, route: "Netlify Function" };
  }

  if (action === "health") {
    const response = await fetchWithTimeout(`${config.instanceUrl}/healthz`, { headers: { Accept: "text/plain, application/json" } }, timeoutMs);
    const text = await response.text();
    if (!response.ok) throw new Error(`Health endpoint returned HTTP ${response.status}.`);
    return { status: response.status, data: text || "OK", route: "Direct browser" };
  }

  if (!config.apiKey) throw new Error("Enter an API key or switch to Secure Netlify Function mode.");
  const response = await fetchWithTimeout(`${config.instanceUrl}${normalizeN8nPath(config.apiBasePath)}/workflows?limit=1`, {
    headers: { Accept: "application/json", "X-N8N-API-KEY": config.apiKey }
  }, timeoutMs);
  const text = await response.text();
  let data = text;
  try { data = text ? JSON.parse(text) : null; } catch (error) { /* Text response is still useful. */ }
  if (!response.ok) {
    const detail = data?.message || data?.error || `API returned HTTP ${response.status}.`;
    throw new Error(detail);
  }
  return { status: response.status, data, route: "Direct browser" };
}

function getN8nEnvironmentText() {
  const domain = String(document.getElementById("n8nPublicDomain")?.value || "n8n.example.com").trim().replace(/^https?:\/\//, "").replace(/\/+$/, "") || "n8n.example.com";
  const protocol = document.getElementById("n8nProtocol")?.value || "https";
  const port = document.getElementById("n8nPort")?.value || "5678";
  const timezone = document.getElementById("n8nTimezone")?.value.trim() || "Asia/Kolkata";
  const publicUrl = `${protocol}://${domain}/`;
  return [
    `N8N_HOST=${domain}`,
    `N8N_PORT=${port}`,
    `N8N_PROTOCOL=${protocol}`,
    `N8N_EDITOR_BASE_URL=${publicUrl}`,
    `WEBHOOK_URL=${publicUrl}`,
    `GENERIC_TIMEZONE=${timezone}`,
    `TZ=${timezone}`,
    "N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS=true",
    "N8N_ENCRYPTION_KEY=replace-with-a-long-random-secret"
  ].join("\n");
}

function updateN8nEnvironmentOutput() {
  const output = document.getElementById("n8nEnvironmentOutput");
  if (output) output.textContent = getN8nEnvironmentText();
}

function getN8nCodeExamples(config = getN8nFormConfig(document.getElementById("n8nConnectionForm"))) {
  const base = config.instanceUrl || "https://your-workspace.app.n8n.cloud";
  const apiPath = normalizeN8nPath(config.apiBasePath);
  return {
    curl: `curl --request GET \\\n  --url '${base}${apiPath}/workflows?limit=1' \\\n  --header 'Accept: application/json' \\\n  --header 'X-N8N-API-KEY: YOUR_N8N_API_KEY'`,
    javascript: `// Run this server-side. Do not expose API keys in browser code.\nconst response = await fetch(\n  '${base}${apiPath}/workflows?limit=1',\n  {\n    headers: {\n      Accept: 'application/json',\n      'X-N8N-API-KEY': process.env.N8N_API_KEY\n    }\n  }\n);\n\nif (!response.ok) {\n  throw new Error(\`n8n returned HTTP \${response.status}\`);\n}\n\nconst workflows = await response.json();\nconsole.log(workflows);`,
    netlify: `// This project includes: netlify/functions/n8n-proxy.js\n// Add these in Netlify → Site configuration → Environment variables:\n// N8N_BASE_URL=${base}\n// N8N_API_KEY=your-secret-api-key\n// N8N_API_BASE_PATH=${apiPath}\n\nconst response = await fetch('/.netlify/functions/n8n-proxy', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ action: 'api', timeoutMs: 10000 })\n});\n\nconst result = await response.json();\nif (!response.ok || !result.ok) throw new Error(result.error);\nconsole.log(result.data);`
  };
}

function updateN8nCodeOutput() {
  const output = document.getElementById("n8nCodeOutput");
  if (!output) return;
  const active = document.querySelector(".n8n-code-tab.active")?.dataset.codeTab || "curl";
  output.textContent = getN8nCodeExamples()[active];
}

function setN8nConnectionMode(form) {
  const proxyMode = form.elements.connectionMode.value === "netlify";
  form.elements.proxyPath.disabled = !proxyMode;
  form.elements.apiKey.disabled = proxyMode;
  form.elements.rememberApiKey.disabled = proxyMode;
  if (proxyMode) {
    setN8nResult("warning", "Secure proxy mode", "API tests will use the included Netlify Function. Configure N8N_BASE_URL and N8N_API_KEY in Netlify environment variables before deployment.");
  }
}

function populateN8nForm(config) {
  const form = document.getElementById("n8nConnectionForm");
  if (!form) return;
  ["connectionName", "hostingType", "connectionMode", "proxyPath", "instanceUrl", "apiBasePath", "requestTimeout", "apiKey"].forEach((name) => {
    if (form.elements[name]) form.elements[name].value = config[name] ?? "";
  });
  form.elements.rememberApiKey.checked = Boolean(config.rememberApiKey);
  const webhookForm = document.getElementById("n8nWebhookForm");
  if (webhookForm) {
    webhookForm.elements.testWebhookUrl.value = config.testWebhookUrl || "";
    webhookForm.elements.productionWebhookUrl.value = config.productionWebhookUrl || "";
    webhookForm.elements.method.value = config.webhookMethod || "POST";
    webhookForm.elements.target.value = config.webhookTarget || "test";
    webhookForm.elements.headerName.value = config.webhookHeaderName || "";
  }
  const domainInput = document.getElementById("n8nPublicDomain");
  if (domainInput) domainInput.value = config.publicDomain || (config.instanceUrl ? config.instanceUrl.replace(/^https?:\/\//, "").split("/")[0] : "");
  const protocol = document.getElementById("n8nProtocol");
  if (protocol) protocol.value = config.protocol || "https";
  const port = document.getElementById("n8nPort");
  if (port) port.value = config.port || "5678";
  const timezone = document.getElementById("n8nTimezone");
  if (timezone) timezone.value = config.timezone || loadSettings().timezone || "Asia/Kolkata";
  setN8nConnectionMode(form);
}

function initN8nConfig() {
  let config = loadN8nConfig();
  const connectionForm = document.getElementById("n8nConnectionForm");
  const webhookForm = document.getElementById("n8nWebhookForm");
  const payloadInput = document.getElementById("n8nWebhookPayload");
  let activeCodeTab = "curl";

  populateN8nForm(config);
  updateN8nOverview(config);
  updateN8nEnvironmentOutput();
  updateN8nCodeOutput();
  renderN8nLogs();

  connectionForm?.elements.connectionMode.addEventListener("change", () => {
    setN8nConnectionMode(connectionForm);
    updateN8nCodeOutput();
  });
  connectionForm?.addEventListener("input", updateN8nCodeOutput);

  document.getElementById("toggleN8nApiKey")?.addEventListener("click", (event) => {
    const input = connectionForm.elements.apiKey;
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    event.currentTarget.textContent = show ? "Hide" : "Show";
    event.currentTarget.setAttribute("aria-label", show ? "Hide API key" : "Show API key");
  });

  document.getElementById("openN8nInstance")?.addEventListener("click", () => {
    try {
      const url = validateN8nUrl(connectionForm.elements.instanceUrl.value, "Instance URL");
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (error) { showToast(error.message); }
  });

  connectionForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!connectionForm.checkValidity()) { connectionForm.reportValidity(); return; }
    try {
      const next = getN8nFormConfig(connectionForm);
      validateN8nUrl(next.instanceUrl, "Instance URL");
      config = saveN8nConfig({ ...config, ...next });
      updateN8nOverview(config);
      setN8nResult("success", "Configuration saved", next.connectionMode === "netlify" ? "Connection details saved. Add the n8n URL and API key to Netlify environment variables before testing." : "Connection details saved in this browser.");
      showToast("n8n connection saved.");
    } catch (error) { setN8nResult("error", "Configuration not saved", error.message); }
  });

  async function handleConnectionTest(action) {
    const label = action === "health" ? "Health check" : "API authentication";
    try {
      const next = getN8nFormConfig(connectionForm);
      setN8nResult("loading", `${label} running`, "Contacting the configured n8n instance…");
      const result = await runN8nConnectionTest(action, next);
      const now = new Date().toISOString();
      const updates = action === "api" ? { lastApiStatus: "success", lastApiCheckedAt: now } : {};
      config = saveN8nConfig({ ...config, ...next, ...updates });
      updateN8nOverview(config);
      const detail = action === "api" ? `Authentication succeeded through ${result.route} (HTTP ${result.status}).` : `Instance health endpoint responded through ${result.route} (HTTP ${result.status}).`;
      setN8nResult("success", `${label} successful`, detail);
      addN8nLog("success", `${label} successful`, `${result.route} · HTTP ${result.status}`);
    } catch (error) {
      const message = n8nRequestErrorMessage(error);
      const now = new Date().toISOString();
      if (action === "api") config = saveN8nConfig({ ...config, ...getN8nFormConfig(connectionForm), lastApiStatus: "error", lastApiCheckedAt: now });
      updateN8nOverview(config);
      setN8nResult("error", `${label} failed`, message);
      addN8nLog("error", `${label} failed`, message);
    }
  }

  document.getElementById("testN8nHealth")?.addEventListener("click", () => handleConnectionTest("health"));
  document.getElementById("testN8nApi")?.addEventListener("click", () => handleConnectionTest("api"));

  function validatePayload(showToastOnError = false) {
    const helper = document.getElementById("n8nPayloadValidation");
    try {
      const parsed = JSON.parse(payloadInput.value || "{}");
      if (helper) { helper.textContent = "Valid JSON"; helper.style.color = "var(--color-success)"; }
      return parsed;
    } catch (error) {
      if (helper) { helper.textContent = `Invalid JSON: ${error.message}`; helper.style.color = "var(--color-danger)"; }
      if (showToastOnError) showToast("Fix the webhook JSON payload before sending.");
      return null;
    }
  }
  payloadInput?.addEventListener("input", () => validatePayload(false));
  document.getElementById("formatN8nPayload")?.addEventListener("click", () => {
    const payload = validatePayload(true);
    if (payload === null) return;
    payloadInput.value = JSON.stringify(payload, null, 2);
    validatePayload(false);
    showToast("Webhook JSON formatted.");
  });
  document.getElementById("copyProductionWebhook")?.addEventListener("click", () => {
    const value = webhookForm.elements.productionWebhookUrl.value.trim();
    if (!value) { showToast("Enter a production webhook URL first."); return; }
    copyText(value, "Production webhook URL copied.");
  });

  webhookForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const method = webhookForm.elements.method.value;
    const target = webhookForm.elements.target.value;
    const urlValue = target === "production" ? webhookForm.elements.productionWebhookUrl.value : webhookForm.elements.testWebhookUrl.value;
    let url;
    try { url = validateN8nUrl(urlValue, `${target === "production" ? "Production" : "Test"} webhook URL`); }
    catch (error) { showToast(error.message); return; }
    const payload = validatePayload(true);
    if (payload === null) return;
    const headers = { Accept: "application/json, text/plain, */*" };
    const headerName = webhookForm.elements.headerName.value.trim();
    const headerValue = webhookForm.elements.headerValue.value;
    if (headerName && headerValue) headers[headerName] = headerValue;
    const options = { method, headers };
    if (!["GET", "HEAD"].includes(method)) {
      headers["Content-Type"] = "application/json";
      options.body = JSON.stringify(payload);
    }
    const responsePanel = document.getElementById("n8nWebhookResponse");
    const responseMeta = document.getElementById("n8nWebhookResponseMeta");
    const responseBody = document.getElementById("n8nWebhookResponseBody");
    const started = performance.now();
    document.getElementById("sendN8nWebhook").disabled = true;
    try {
      const response = await fetchWithTimeout(url, options, Number(connectionForm.elements.requestTimeout.value) || 10000);
      const text = await response.text();
      let display = text || "(empty response body)";
      try { display = JSON.stringify(JSON.parse(text), null, 2); } catch (error) { /* Keep text. */ }
      responsePanel.hidden = false;
      responseMeta.textContent = `HTTP ${response.status} · ${Math.round(performance.now() - started)} ms · ${target} URL`;
      responseBody.textContent = display;
      config = saveN8nConfig({
        ...config,
        testWebhookUrl: webhookForm.elements.testWebhookUrl.value.trim(),
        productionWebhookUrl: webhookForm.elements.productionWebhookUrl.value.trim(),
        webhookMethod: method,
        webhookTarget: target,
        webhookHeaderName: headerName
      });
      updateN8nOverview(config);
      addN8nLog(response.ok ? "success" : "warning", `Webhook returned HTTP ${response.status}`, `${method} · ${target} URL · ${Math.round(performance.now() - started)} ms`);
      showToast(response.ok ? "Webhook request completed." : `Webhook returned HTTP ${response.status}.`);
    } catch (error) {
      const message = n8nRequestErrorMessage(error);
      responsePanel.hidden = false;
      responseMeta.textContent = `Request failed · ${Math.round(performance.now() - started)} ms`;
      responseBody.textContent = `${message}\n\nFor browser webhook requests, set Allowed Origins (CORS) in the n8n Webhook node to your deployed dashboard origin.`;
      addN8nLog("error", "Webhook request failed", message);
      showToast("Webhook request failed. Review the response panel.");
    } finally {
      document.getElementById("sendN8nWebhook").disabled = false;
    }
  });

  document.getElementById("copyN8nResponse")?.addEventListener("click", () => copyText(document.getElementById("n8nWebhookResponseBody")?.textContent || "", "Response copied."));

  ["n8nPublicDomain", "n8nTimezone", "n8nProtocol", "n8nPort"].forEach((id) => document.getElementById(id)?.addEventListener("input", updateN8nEnvironmentOutput));
  document.getElementById("n8nProtocol")?.addEventListener("change", updateN8nEnvironmentOutput);
  document.getElementById("copyN8nEnvironment")?.addEventListener("click", () => copyText(getN8nEnvironmentText(), "Environment variables copied."));

  document.querySelectorAll(".n8n-code-tab").forEach((button) => button.addEventListener("click", () => {
    activeCodeTab = button.dataset.codeTab;
    document.querySelectorAll(".n8n-code-tab").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-selected", String(selected));
    });
    const output = document.getElementById("n8nCodeOutput");
    if (output) output.textContent = getN8nCodeExamples()[activeCodeTab];
  }));
  document.getElementById("copyN8nCode")?.addEventListener("click", () => copyText(document.getElementById("n8nCodeOutput")?.textContent || "", "Code copied."));

  document.getElementById("clearN8nLogs")?.addEventListener("click", () => {
    try { localStorage.removeItem(N8N_LOG_KEY); } catch (error) { /* Optional. */ }
    renderN8nLogs();
    showToast("Connection log cleared.");
  });

  document.getElementById("exportN8nConfig")?.addEventListener("click", () => {
    const current = { ...loadN8nConfig(), apiKey: "", rememberApiKey: false };
    downloadJson("it-cyber-n8n-config-redacted.json", { application: "IT Cyber Business Suite", type: "n8n-configuration", exportedAt: new Date().toISOString(), config: current });
    showToast("Redacted n8n configuration downloaded.");
  });

  document.getElementById("resetN8nConfig")?.addEventListener("click", () => {
    if (!window.confirm("Remove the saved n8n configuration, API key and diagnostic log from this browser?")) return;
    try {
      localStorage.removeItem(N8N_CONFIG_KEY);
      localStorage.removeItem(N8N_LOG_KEY);
      sessionStorage.removeItem(N8N_SESSION_KEY);
    } catch (error) { /* Continue with page reset. */ }
    config = { ...DEFAULT_N8N_CONFIG };
    connectionForm.reset();
    webhookForm.reset();
    populateN8nForm(config);
    updateN8nOverview(config);
    updateN8nEnvironmentOutput();
    updateN8nCodeOutput();
    renderN8nLogs();
    setN8nResult("", "Ready to configure", "Enter an instance URL, then run a health or API test.");
    showToast("n8n configuration removed.");
  });

  validatePayload(false);
}


function initializeApp() {
  const page = document.body.dataset.page;
  if (page !== "login") {
    try {
      if (localStorage.getItem(`${STORAGE_PREFIX}signed_out`) === "true") {
        const current = window.location.pathname.split("/").pop() || "index.html";
        window.location.replace(`login.html?returnTo=${encodeURIComponent(current)}`);
        return;
      }
    } catch (error) {
      /* Continue as a local demo if browser storage is unavailable. */
    }
    initCommon();
  }
  const initializers = { dashboard: initDashboard, customers: initCustomers, leads: initLeads, projects: initProjects, tasks: initTasks, reports: initReports, settings: initSettings, "n8n-config": initN8nConfig, profile: initProfile, login: initLogin };
  initializers[page]?.();
}

document.addEventListener("DOMContentLoaded", initializeApp);
