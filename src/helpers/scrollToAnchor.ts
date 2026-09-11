/**
 * Скроллит к <span id="..."/>. Элемент может появиться не сразу
 * (переключение вкладки, ленивая загрузка глав), поэтому ждём его до 3 секунд.
 * Без smooth: при включённом «уменьшить движение» Chrome игнорирует плавный scrollTo.
 */
export const scrollToAnchor = (id: string, attempts = 30) => {
  const target = document.querySelector(`span[id="${id}"]`);

  if (target) {
    target.scrollIntoView({ block: 'start' });
    return;
  }

  if (attempts > 0) {
    setTimeout(() => scrollToAnchor(id, attempts - 1), 100);
  }
};
