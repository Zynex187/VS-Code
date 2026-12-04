const counters = document.querySelectorAll(".counter");

for (const counter of counters) {
  const buttons = counter.querySelectorAll(".counter__button");
  const number = counter.querySelector(".counter__number");
  let value = 0;

  buttons[0].addEventListener("click", () => {
    if (value > 0) {
      value--;
    }
    number.textContent = value;
  });

  buttons[1].addEventListener("click", () => {
    value++;
    number.textContent = value;
  });
}
