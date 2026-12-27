async function showRecentActivity() {
  const list = document.querySelector("#activity ul");

  try {
    const response = await fetch("activity.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const activities = await response.json();
    activities.sort((a, b) => b.date.localeCompare(a.date));

    function appendActivity({ date, category, title, url }) {
      const item = document.createElement("li");
      const time = document.createElement("time");
      time.className = "small";
      time.dateTime = date;
      time.textContent = date.split("-").reverse().join(".");

      const link = document.createElement("a");
      link.href = url;
      link.textContent = title;

      item.append(time, ` · ${category} · `, link);
      list.append(item);
    }

    if (!activities.length) {
      document.querySelector("#activity").hidden = true;
      return;
    }

    const initialLimit = 5;
    activities.slice(0, initialLimit).forEach(appendActivity);

    if (activities.length > initialLimit) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Pokaż więcej";
      button.addEventListener("click", () => {
        activities.slice(initialLimit, 15).forEach(appendActivity);
        button.remove();
      });
      list.after(button);
    }
  } catch (error) {
    console.error(error);
    const message = document.createElement("p");
    message.textContent = "Nie udało się wczytać ostatniej aktywności.";
    list.replaceWith(message);
  }
}

showRecentActivity();
