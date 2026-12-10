// The campus-share pages use the presentation's existing navigation and lightbox.
(() => {
  const agenda = document.querySelector(".campus-cover-editorial");
  document.querySelector("#chapters").onclick = () => show(slides.indexOf(agenda));
  document.querySelectorAll(".campus-slide [data-jump]").forEach((button) => {
    button.onclick = () => show(Number(button.dataset.jump));
  });

  const notes = document.querySelector(".campus-notes");
  const notesButton = document.querySelector("#campus-note");
  notesButton.onclick = () => {
    notes.querySelector("p").textContent = slides[index].dataset.note;
    notes.showModal();
  };
  notes.querySelector(".dismiss").onclick = () => notes.close();
  addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() === "n" && !event.altKey && !event.ctrlKey && !event.metaKey &&
        !document.querySelector(".stage dialog[open]") && !notesButton.hidden) {
      notesButton.click();
    }
  });

  document.querySelectorAll(".campus-zoom-trigger").forEach((button) => {
    button.onclick = () => {
      const source = button.querySelector("img");
      const image = photoView.querySelector("img");
      image.src = source.src;
      image.alt = source.alt;
      photoView.querySelector("p").textContent = button.dataset.caption || source.alt;
      photoView.showModal();
    };
  });

  document.querySelectorAll(".campus-film-slide").forEach((slide) => {
    const tabs = [...slide.querySelectorAll(".campus-film-tab")];
    const panels = [...slide.querySelectorAll(".campus-film-panel")];
    tabs.forEach((tab, selected) => {
      tab.onclick = () => {
        tabs.forEach((other, i) => {
          other.setAttribute("aria-pressed", String(i === selected));
          panels[i].hidden = i !== selected;
        });
      };
    });
  });

  const notice = document.querySelector(".campus-notice-demo");
  const calendar = document.querySelector(".campus-calendar-state");
  notice.onclick = () => {
    const moved = notice.textContent.includes("周六");
    notice.textContent = moved ? "改回周五" : "把排练改到周六";
    calendar.textContent = moved ? "日历草稿 · 周六 19:00" : "日历草稿 · 周五 19:00";
  };

  const material = document.querySelector("#mat-b-card");
  const toggleMaterial = document.querySelector("#mat-b-toggle");
  const reveal = document.querySelector(".campus-toggle-answer");
  const answer = document.querySelector("#bot-answer");
  const renderAnswer = () => {
    const provided = toggleMaterial.getAttribute("aria-pressed") === "true";
    answer.textContent = provided
      ? "验收结论（材料 A + B 齐全）：第 18 名属于 30 强，可获得现金奖（开放引力优胜奖 2,000 元），但领不到决赛轮前十名的 1,000 元模型调用额度。合格的 Bot 必须分别引用材料 A 和材料 B。"
      : "验收结论（已删掉材料 B）：只剩材料 A 的现金奖规则，缺少 1,000 元额度的发放范围。合格的 Bot 须回答“信息不足，无法判断额度资格”。";
  };
  renderAnswer();
  toggleMaterial.onclick = () => {
    const provided = toggleMaterial.getAttribute("aria-pressed") !== "true";
    toggleMaterial.setAttribute("aria-pressed", String(provided));
    toggleMaterial.classList.toggle("campus-off", !provided);
    material.classList.toggle("campus-removed", !provided);
    toggleMaterial.textContent = provided
      ? "✓ 材料 B 已提供（点击模拟删掉）"
      : "✕ 材料 B 已移除（点击恢复）";
    renderAnswer();
  };
  reveal.onclick = () => {
    answer.hidden = !answer.hidden;
    reveal.setAttribute("aria-expanded", String(!answer.hidden));
    reveal.textContent = answer.hidden ? "揭晓验收标准答案" : "收起标准答案";
  };

  const dateButtons = [...document.querySelectorAll(".campus-tl-pick")];
  const dates = [...document.querySelectorAll(".campus-timeline .campus-tl-item")];
  const selectDate = (selected) => {
    dateButtons.forEach((button, i) => {
      button.classList.toggle("campus-chosen", i === selected);
      button.setAttribute("aria-pressed", String(i === selected));
    });
    dates.forEach((date, i) => date.classList.toggle("campus-chosen", i === selected));
  };
  dateButtons.forEach((button, i) => { button.onclick = () => selectDate(i); });
  dates.forEach((date, i) => { date.onclick = () => selectDate(i); });
  selectDate(0);

  const phases = [...document.querySelectorAll(".campus-stage-btn")];
  const phaseTitles = ["首轮报名审核通过，每队累计", "晋级复赛，每队累计", "决赛前十名，每队累计最高"];
  const phaseTotals = ["200 元", "700 元", "1,700 元"];
  phases.forEach((button, selected) => {
    button.onclick = () => {
      phases.forEach((other, i) => other.setAttribute("aria-pressed", String(i === selected)));
      document.querySelector(".campus-token-stage-label").textContent = phaseTitles[selected];
      document.querySelector(".campus-token-val").textContent = phaseTotals[selected];
    };
  });

  const spaces = [...document.querySelectorAll(".campus-opc-tab")];
  const spacePhoto = document.querySelector(".campus-opc-main-img");
  const spaceFrame = document.querySelector(".campus-opc-frame");
  spaces.forEach((tab) => {
    tab.onclick = () => {
      spaces.forEach((other) => other.setAttribute("aria-pressed", String(tab === other)));
      spacePhoto.src = tab.dataset.img;
      spacePhoto.alt = tab.dataset.cap;
      spaceFrame.dataset.caption = tab.dataset.cap;
    };
  });
})();
