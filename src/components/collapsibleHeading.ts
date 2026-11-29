// A heading that collapses/expands its parent container. Everything in the
// container other than the heading is hidden while collapsed (see style.css).
export const CollapsibleHeading = (container: HTMLElement, label: string) => {
  const heading = document.createElement('h2');
  heading.classList.add('section-heading');

  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-expanded', 'true');

  const text = document.createElement('span');
  text.textContent = label;
  const chevron = document.createElement('span');
  chevron.classList.add('section-chevron');
  chevron.setAttribute('aria-hidden', 'true');
  chevron.textContent = '▾';
  button.append(text, chevron);

  button.addEventListener('click', () => {
    const collapsed = container.classList.toggle('collapsed');
    button.setAttribute('aria-expanded', String(!collapsed));
  });

  heading.appendChild(button);
  return heading;
};
