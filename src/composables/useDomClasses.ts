export default function useDomClasses() {
  function addActiveClass(el: HTMLElement) {
    if (!el) return;
    el.classList.add('svenson-plugin-active');
  }

  function removeActiveClass(el: HTMLElement) {
    if (!el) return;
    el.classList.remove('svenson-plugin-active');
  }

  return { addActiveClass, removeActiveClass };
}
