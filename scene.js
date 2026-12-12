/**
 * Cảnh nhà hàng dùng lại được: renderRestaurantScene(phần_tử_chứa)
 * Cần nạp data/scene.js trước file này.
 */
function renderRestaurantScene(container) {
  const plan = document.createElement("div");
  plan.className = "floor-plan";

  const info = document.createElement("div");
  info.className = "room-info";
  info.setAttribute("aria-live", "polite");
  info.textContent = "Bấm vào một khu trong nhà hàng để xem thuật ngữ.";

  SCENE_DATA.forEach((area) => {
    const room = document.createElement("button");
    room.type = "button";
    room.className = `room room-${area.id}`;
    room.setAttribute("aria-pressed", "false");
    room.innerHTML = `<span class="room-icon" aria-hidden="true">${area.icon}</span><span>${area.place}</span>`;

    room.addEventListener("click", () => {
      plan.querySelectorAll(".room").forEach((r) => r.setAttribute("aria-pressed", String(r === room)));
      const term = document.createElement("strong");
      term.textContent = `${area.place} = ${area.term}`;
      const text = document.createElement("p");
      text.textContent = area.text;
      info.replaceChildren(term, text);
    });
    plan.appendChild(room);
  });

  container.replaceChildren(plan, info);
}
