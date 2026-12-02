export const SERVICE_TYPES = [
  "Oil change",
  "Chain service",
  "Tires",
  "Brakes",
  "Battery",
  "Coolant",
  "Air filter",
  "Spark plug",
  "Inspection",
  "Repair",
  "Other",
];

export function todayIso() {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function isValidIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);

  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

export function toDisplayDate(value) {
  if (!value) return "";

  if (!isValidIsoDate(value)) return value;

  const [year, month, day] = value.split("-");

  return `${month}/${day}/${year}`;
}

export function toIsoDate(value) {
  const match = value.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

  if (!match) return "";

  const [, month, day, year] = match;
  const result = `${year}-${month}-${day}`;

  return isValidIsoDate(result) ? result : "";
}

export function formatDate(value) {
  return value ? toDisplayDate(value) : "Not set";
}

export function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value || 0);
}
export function formatMileage(value) {
  return `${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(value || 0)} mi`;
}
export function formatNumber(value) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(value || 0);
}
export function parseNumber(value) {
  const cleaned = value.replace(/[^0-9.]/g, "");
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}
export function getDueStatus(record, currentMileage) {
  const hasMileageDue = record.nextDueMileage !== null;
  const hasDateDue = Boolean(record.nextDueDate);
  if (!hasMileageDue && !hasDateDue) return "none";
  const today = new Date(`${todayIso()}T12:00:00`).getTime();
  const dueDate = hasDateDue
    ? new Date(`${record.nextDueDate}T12:00:00`).getTime()
    : Number.POSITIVE_INFINITY;
  const mileageOverdue =
    hasMileageDue && currentMileage >= (record.nextDueMileage ?? Infinity);
  const dateOverdue = hasDateDue && dueDate <= today;
  if (mileageOverdue || dateOverdue) return "overdue";
  const milesRemaining = hasMileageDue
    ? (record.nextDueMileage ?? Infinity) - currentMileage
    : Infinity;
  const daysRemaining = hasDateDue
    ? Math.ceil((dueDate - today) / 86_400_000)
    : Infinity;
  if (milesRemaining <= 500 || daysRemaining <= 30) return "soon";
  return "future";
}
export function getDueSummary(record, currentMileage) {
  const parts = [];
  if (record.nextDueMileage !== null) {
    const remaining = record.nextDueMileage - currentMileage;
    if (remaining <= 0) {
      parts.push(`${formatMileage(Math.abs(remaining))} overdue`);
    } else {
      parts.push(`in ${formatMileage(remaining)}`);
    }
  }
  if (record.nextDueDate) {
    const today = new Date(`${todayIso()}T12:00:00`).getTime();
    const due = new Date(`${record.nextDueDate}T12:00:00`).getTime();
    const days = Math.ceil((due - today) / 86_400_000);
    if (days <= 0) {
      parts.push(
        `${Math.abs(days)} day${Math.abs(days) === 1 ? "" : "s"} overdue`,
      );
    } else {
      parts.push(formatDate(record.nextDueDate));
    }
  }
  return parts.length ? parts.join(" • ") : "No next service set";
}
export function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
export function getLatestRecordsByServiceType(records) {
  const sorted = [...records].sort((a, b) => {
    const dateCompare = b.date.localeCompare(a.date);
    if (dateCompare !== 0) return dateCompare;
    return b.createdAt.localeCompare(a.createdAt);
  });
  const seen = new Set();
  return sorted.filter((record) => {
    const key = record.serviceType.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
export function getReminderScore(record, currentMileage) {
  const status = getDueStatus(record, currentMileage);
  const priority = status === "overdue" ? 0 : status === "soon" ? 1 : 2;
  let distance = 1_000_000;
  if (record.nextDueMileage !== null) {
    distance = Math.min(
      distance,
      Math.abs(record.nextDueMileage - currentMileage),
    );
  }
  if (record.nextDueDate) {
    const today = new Date(`${todayIso()}T12:00:00`).getTime();
    const due = new Date(`${record.nextDueDate}T12:00:00`).getTime();
    distance = Math.min(
      distance,
      Math.abs(Math.ceil((due - today) / 86_400_000)) * 20,
    );
  }
  return priority * 10_000_000 + distance;
}
export function getServiceIcon(serviceType) {
  const value = serviceType.toLowerCase();
  if (value.includes("oil")) return "◒";
  if (value.includes("chain")) return "⛓";
  if (value.includes("brake")) return "◎";
  if (value.includes("tire")) return "◯";
  if (value.includes("battery")) return "▣";
  if (value.includes("coolant")) return "≈";
  if (value.includes("filter")) return "▽";
  if (value.includes("spark")) return "✦";
  if (value.includes("inspect")) return "✓";
  if (value.includes("repair")) return "⌁";
  return "◆";
}

// Combine maintenance records and scheduled reminders.
export function getScheduledServices(records, scheduled = []) {
  return [
    ...getLatestRecordsByServiceType(records),
    ...scheduled.map((item) => ({
      ...item,
      independent: true,
      mileage: null,
    })),
  ];
}
