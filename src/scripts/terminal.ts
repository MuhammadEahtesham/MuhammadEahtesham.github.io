/** Types each item letter by letter, pauses, deletes it, then moves to the next, forever. */
export function typeInLoop(el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const items = JSON.parse(el.dataset.typed!) as string[];
  let item = 0;
  let length = 0;
  let deleting = false;

  const step = () => {
    const text = items[item]!;
    let delay: number;
    if (deleting) {
      length -= 1;
      delay = 35;
      if (length === 0) {
        deleting = false;
        item = (item + 1) % items.length;
        delay = 400;
      }
    } else {
      length += 1;
      delay = 70 + Math.random() * 50;
      if (length === text.length) {
        deleting = true;
        delay = 1600;
      }
    }
    el.textContent = text.slice(0, length);
    setTimeout(step, delay);
  };
  setTimeout(step, 600);
}
