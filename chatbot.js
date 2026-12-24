/* ===== ByteMark chat assistant =====
   Rule-based: no API key or server needed. Edit TOPICS to change answers. */
(() => {
  const TOPICS = [
    { keys: /\b(services?|offer|do you do)\b/i, text: 'We offer website development, AI website development, responsive design, graphic design and video editing.' },
    { keys: /\b(price|pricing|cost|charges?|budget|quote|kitna|rate)/i, text: 'The price depends on what you need. Send us your requirements and we will share a quote.', contact: true },
    { keys: /\b(websites?|web|ai)\b/i, text: 'We build responsive websites, including ones with AI features. Tell us about your business to get started.', contact: true },
    { keys: /\b(video|graphic|logo|design|editing)/i, text: 'Yes, we do graphic design and video editing, from logos and social posts to reels.' },
    { keys: /\b(founder|owner|ankit|about)\b/i, text: 'ByteMark Technologies was founded by Ankit Haraswal, a web developer.' },
    { keys: /\b(contact|call|phone|number|email|whatsapp|start|talk)/i, text: 'You can reach us here:', contact: true },
    { keys: /\b(hi|hii|hello|hey|namaste)\b/i, text: 'Hello! What would you like to know?' }
  ];
  const FALLBACK = { text: 'I can’t answer that one yet. Please contact the team directly:', contact: true };

  const root = document.createElement('div');
  root.className = 'chat';
  root.innerHTML = `
    <section class="chat-panel" id="chat-panel" aria-label="ByteMark assistant" hidden>
      <h2>ByteMark assistant</h2>
      <div class="chat-log" aria-live="polite"></div>
      <div class="chat-quick"><button type="button">Services</button><button type="button">Pricing</button><button type="button">Contact</button></div>
      <form><input aria-label="Your message" placeholder="Type your question" maxlength="200" autocomplete="off"><button>Send</button></form>
    </section>
    <button type="button" class="chat-toggle" aria-expanded="false" aria-controls="chat-panel">Ask us</button>`;
  document.body.append(root);

  const panel = root.querySelector('.chat-panel');
  const log = root.querySelector('.chat-log');
  const form = root.querySelector('form');
  const input = root.querySelector('input');
  const toggle = root.querySelector('.chat-toggle');

  function add(text, who) {
    const message = document.createElement('p');
    message.className = who;
    message.textContent = text;
    log.append(message);
    log.scrollTop = log.scrollHeight;
    return message;
  }

  function ask(question) {
    add(question, 'me');
    const topic = TOPICS.find((t) => t.keys.test(question)) || FALLBACK;
    const reply = add(topic.text, 'bot');
    if (topic.contact) {
      [['WhatsApp', `https://wa.me/${SITE.whatsapp}`], ['Call', 'tel:+917984158475'], ['Email', `mailto:${SITE.email}`]].forEach(([label, href]) => {
        const link = Object.assign(document.createElement('a'), { textContent: label, href });
        if (label === 'WhatsApp') { link.target = '_blank'; link.rel = 'noopener'; }
        reply.append(link);
      });
    }
    log.scrollTop = log.scrollHeight;
  }

  const setOpen = (open) => {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'Close chat' : 'Ask us';
  };
  toggle.addEventListener('click', () => setOpen(panel.hidden));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  root.querySelector('.chat-quick').addEventListener('click', (e) => {
    if (e.target.matches('button')) ask(e.target.textContent);
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const question = input.value.trim();
    if (question) ask(question);
    input.value = '';
  });
  add('Hi! Ask me about our services or how to start.', 'bot');
})();
