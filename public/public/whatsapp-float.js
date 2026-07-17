(function () {
  const phone = "8613825021912";
  const message = "Hello%2C%20I%20am%20interested%20in%20your%20products.%20Please%20send%20me%20more%20details.";
  const href = `https://wa.me/${phone}?text=${message}`;

  if (document.querySelector(".whatsappFloatButton")) return;

  const button = document.createElement("a");
  button.className = "whatsappFloatButton";
  button.href = href;
  button.target = "_blank";
  button.rel = "noopener noreferrer";
  button.setAttribute("aria-label", "Contact ARVOX on WhatsApp");
  button.innerHTML = `
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M16.03 4.5C9.7 4.5 4.55 9.58 4.55 15.84c0 2.15.61 4.18 1.68 5.9L4.5 27.5l5.96-1.65a11.6 11.6 0 0 0 5.57 1.43c6.34 0 11.49-5.08 11.49-11.34S22.37 4.5 16.03 4.5Zm0 20.82c-1.8 0-3.47-.5-4.91-1.37l-.35-.21-3.54.98.99-3.4-.23-.36a9.17 9.17 0 0 1-1.48-4.98c0-5.17 4.27-9.38 9.52-9.38s9.52 4.21 9.52 9.38-4.27 9.34-9.52 9.34Z"/>
      <path d="M21.3 18.38c-.29-.14-1.69-.82-1.95-.91-.26-.1-.45-.14-.64.14-.19.29-.74.91-.91 1.1-.17.19-.34.22-.63.07-.29-.14-1.21-.44-2.3-1.41-.85-.75-1.43-1.68-1.59-1.96-.17-.29-.02-.44.13-.58.13-.13.29-.34.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.52-.88-2.08-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 1-1 2.43 0 1.43 1.05 2.82 1.19 3.01.14.19 2.07 3.11 5.01 4.36.7.3 1.25.48 1.68.61.7.22 1.34.19 1.85.12.56-.08 1.69-.68 1.93-1.34.24-.66.24-1.23.17-1.34-.07-.12-.26-.19-.55-.33Z"/>
    </svg>
    <span>WhatsApp</span>
  `;

  document.body.appendChild(button);
})();
