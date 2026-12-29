/* Full-Stack AI Engineering Lab quiz engine
   Reusable interactive component for assessment pages.

   HTML contract:
   - MCQ card:  <div class="card mcq" data-qid="q1">
                  <div class="options"><button class="option" data-correct="true|false">…</button></div>
                  <div class="feedback"></div>
                  <div class="explanation">…</div>
                </div>
   - Typed card (open question): <div class="card typed" data-qid="q2">
                  <p class="q">Explain your prediction.</p>
                  <textarea class="answer-box" rows="3"></textarea>
                  <button class="check">I'm done — check</button>
                  <div class="feedback"></div>
                  <div class="explanation">… key points / hints …</div>
                </div>
     Typed answers count as attempts only. The learner compares with the explanation.
   - Reveal toggle: <button class="reveal" data-reveal="a1">…</button> paired with <div class="model-answer" id="a1">…</div>
   - Trap toggle:   <button class="reveal reveal-trap" data-reveal="t1">…</button> paired with <div class="trap" id="t1">…</div>
   - Score bar:     <div id="scorebar"><div class="bar"><i></i></div><span id="scoretext"></span></div>
*/

(function () {
  "use strict";

  var barFill = document.querySelector("#scorebar .bar i");
  var scoreText = document.querySelector("#scoretext");
  var mcqs = document.querySelectorAll(".mcq");
  var total = mcqs.length + document.querySelectorAll(".typed").length;
  var answered = 0;
  var correct = 0;

  function updateScore() {
    var pct = total === 0 ? 0 : Math.round((answered / total) * 100);
    if (barFill) barFill.style.width = pct + "%";
    if (scoreText) {
      scoreText.textContent = answered + "/" + total + " attempted · " + correct + "/" + mcqs.length + " MCQs correct";
    }
  }

  function shuffle(card) {
    var group = card.querySelector(".options");
    var buttons = Array.from(group.querySelectorAll(".option"));
    for (var i = buttons.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      [buttons[i], buttons[j]] = [buttons[j], buttons[i]];
    }
    group.append(...buttons);
  }

  // --- MCQ single-select ---
  mcqs.forEach(function (card) {
    shuffle(card);
    var opts = card.querySelectorAll(".option");
    var feedback = card.querySelector(".feedback");
    var explanation = card.querySelector(".explanation");

    opts.forEach(function (opt) {
      opt.addEventListener("click", function () {
        if (card.dataset.answered) return;
        card.dataset.answered = "1";
        answered++;
        var isRight = opt.dataset.correct === "true";
        opts.forEach(function (o) { o.disabled = true; });

        if (isRight) {
          opt.classList.add("is-correct");
          correct++;
          if (feedback) {
            feedback.textContent = "Correct.";
            feedback.className = "feedback ok";
          }
        } else {
          opt.classList.add("is-wrong");
          opts.forEach(function (o) {
            if (o.dataset.correct === "true") o.classList.add("is-correct");
          });
          if (feedback) {
            feedback.textContent = "Not quite — check the explanation below.";
            feedback.className = "feedback no";
          }
        }
        if (explanation) explanation.classList.add("show");
        updateScore();
      });
    });
  });

  // --- Typed answers ---
  document.querySelectorAll(".typed").forEach(function (card) {
    var box = card.querySelector(".answer-box");
    var btn = card.querySelector(".check");
    var explanation = card.querySelector(".explanation");
    if (!box || !btn) return;
    var feedback = card.querySelector(".feedback");
    var question = card.querySelector(".q")?.textContent.trim();
    if (!question) {
      question = "Missing question. This card needs a .q prompt.";
      box.before(question);
    }
    box.setAttribute("aria-label", question);
    if (feedback) feedback.setAttribute("role", "status");
    btn.addEventListener("click", function () {
      if (card.dataset.answered) return;
      var raw = box.value.trim();
      if (raw.length === 0) {
        if (feedback) {
          feedback.textContent = "Enter an answer before comparing.";
          feedback.className = "feedback no";
        }
        box.focus();
        return;
      }

      card.dataset.answered = "1";
      answered++;
      if (feedback) {
        feedback.textContent = "Self-review only. Compare your answer below. Code is not executed or scored.";
        feedback.className = "feedback review";
      }
      updateScore();
      if (explanation) explanation.classList.add("open");
      btn.disabled = true;
      box.readOnly = true;
    });
  });

  // --- reveal toggles (model answers + traps) ---
  document.querySelectorAll(".reveal").forEach(function (btn) {
    var label = btn.textContent;
    var id = btn.dataset.reveal;
    var target = document.getElementById(id);
    if (!target) return;
    btn.setAttribute("aria-controls", id);
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", function () {
      var open = target.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? label.replace("Reveal", "Hide") : label;
    });
  });

  // --- reset ---
  var resetBtn = document.getElementById("reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      document.querySelectorAll('.reveal[aria-expanded="true"]').forEach(function (btn) { btn.click(); });
      document.querySelectorAll('.checklist input[type="checkbox"]').forEach(function (box) { box.checked = false; });
      mcqs.forEach(function (card) {
        shuffle(card);
        delete card.dataset.answered;
        card.querySelectorAll(".option").forEach(function (o) {
          o.disabled = false;
          o.classList.remove("is-correct", "is-wrong");
        });
        var fb = card.querySelector(".feedback");
        if (fb) { fb.className = "feedback"; fb.textContent = ""; }
        var ex = card.querySelector(".explanation");
        if (ex) ex.classList.remove("show", "open");
      });
      document.querySelectorAll(".typed").forEach(function (card) {
        delete card.dataset.answered;
        var box = card.querySelector(".answer-box");
        var btn = card.querySelector(".check");
        if (box) { box.value = ""; box.readOnly = false; }
        if (btn) btn.disabled = false;
        var fb = card.querySelector(".feedback");
        if (fb) { fb.className = "feedback"; fb.textContent = ""; }
        var ex = card.querySelector(".explanation");
        if (ex) ex.classList.remove("show", "open");
      });
      answered = 0; correct = 0;
      updateScore();
    });
  }

  updateScore();
})();
