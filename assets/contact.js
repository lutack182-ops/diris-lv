(() => {
  'use strict';
  const recipient = 'dirissia@inbox.lv';
  const translations = {
de: ["DIRIS kontaktieren", "Unternehmen (optional)", "Ihre E-Mail-Adresse", "Betreff", "Nachricht", "Anfrage senden", "E-Mail kopieren", "Anfrage kopieren", "In Gmail öffnen", "In Outlook öffnen", "Schließen", "Ihre Anfrage wird über FormSubmit an DIRIS gesendet. Der Dienst speichert übermittelte Daten bis zu 30 Tage. Geben Sie keine vertraulichen Informationen ein.", "DIRIS Großhandelsanfrage", "Kopiert", "Kopieren fehlgeschlagen. Bitte Text manuell auswählen."],
pl: ["Skontaktuj się z DIRIS", "Firma (opcjonalnie)", "Twój e-mail", "Temat", "Wiadomość", "Wyślij zapytanie", "Kopiuj e-mail", "Kopiuj zapytanie", "Otwórz w Gmailu", "Otwórz w Outlooku", "Zamknij", "Zapytanie zostanie przesłane do DIRIS przez FormSubmit. Usługa przechowuje przesłane dane do 30 dni. Nie wpisuj informacji poufnych.", "Zapytanie hurtowe DIRIS", "Skopiowano", "Nie udało się skopiować. Zaznacz tekst ręcznie."],
    ru: ['Связаться с DIRIS','Компания (необязательно)','Ваш email','Тема','Сообщение','Отправить запрос','Скопировать email','Скопировать запрос','Открыть в Gmail','Открыть в Outlook','Закрыть','Запрос будет передан через FormSubmit на email DIRIS. Сервис хранит отправленные данные до 30 дней. Не указывайте конфиденциальную информацию.','Оптовый запрос DIRIS','Скопировано','Не удалось скопировать. Выделите текст вручную.'],
    lv: ['Sazināties ar DIRIS','Uzņēmums (pēc izvēles)','Jūsu e-pasts','Temats','Ziņojums','Nosūtīt pieprasījumu','Kopēt e-pastu','Kopēt pieprasījumu','Atvērt Gmail','Atvērt Outlook','Aizvērt','Pieprasījums tiks nosūtīts uz DIRIS e-pastu, izmantojot FormSubmit. Pakalpojums glabā iesniegtos datus līdz 30 dienām. Neiekļaujiet konfidenciālu informāciju.','DIRIS vairumtirdzniecības pieprasījums','Nokopēts','Neizdevās nokopēt. Atlasiet tekstu manuāli.'],
    en: ['Contact DIRIS','Company (optional)','Your email','Subject','Message','Send enquiry','Copy email','Copy enquiry','Open Gmail','Open Outlook','Close','Your enquiry will be sent to DIRIS via FormSubmit. The service retains submissions for up to 30 days. Do not include confidential information.','DIRIS wholesale enquiry','Copied','Could not copy. Please select the text manually.']
  };
  const currentLanguage = () => {
    const fixed = document.documentElement.dataset.contactLanguage;
    if (fixed && translations[fixed]) return translations[fixed];
    let lang = document.documentElement.lang;
    if (location.pathname !== '/') {
      try { lang = localStorage.getItem('diris-language') || lang; } catch (_) {}
    }
    return translations[lang] || translations.en;
  };
  const style = document.createElement('style');
  style.textContent = `#diris-contact{box-sizing:border-box;width:min(540px,calc(100% - 24px));max-height:90dvh;overflow:auto;background:#fffdf8;color:#17150f;border:1px solid #d6cdbd;border-radius:16px;padding:24px;font:15px/1.5 system-ui,sans-serif;z-index:10000}#diris-contact::backdrop{background:#0009}#diris-contact *{box-sizing:border-box}#diris-contact h2{font-size:26px;margin:0 40px 10px 0;line-height:1.2}#diris-contact label{display:block;font-weight:600;margin:10px 0}#diris-contact input,#diris-contact textarea{display:block;width:100%;margin-top:4px;padding:10px;border:1px solid #a69e8e;border-radius:6px;background:white;color:#17150f;font:inherit}#diris-contact textarea{min-height:100px;resize:vertical}#diris-contact button{border:1px solid #17150f;border-radius:6px;padding:10px 14px;font:600 14px system-ui;cursor:pointer;background:white;color:#17150f}#diris-contact button[type=submit]{background:#17150f;color:white;width:100%;margin-top:12px}#diris-contact .dc-close{position:absolute;right:12px;top:12px}#diris-contact .dc-actions{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}#diris-contact small{display:block;font-size:12px;line-height:1.5}#diris-contact .dc-email{font-weight:bold;overflow-wrap:anywhere}#diris-contact [hidden]{display:none!important}`;
  document.head.append(style);
  const dialog = document.createElement('dialog');
  dialog.id = 'diris-contact';
  dialog.setAttribute('aria-labelledby','dc-title');
  dialog.innerHTML = `<button type="button" class="dc-close" data-action="close">×</button><h2 id="dc-title"></h2><p class="dc-email">${recipient}</p><form action="https://formsubmit.co/${recipient}" method="post"><input type="hidden" name="_template" value="table"><input type="hidden" name="_subject" value="DIRIS website enquiry"><label><span data-label="1"></span><input name="company" maxlength="160" autocomplete="organization"></label><label><span data-label="2"></span><input type="email" name="email" required maxlength="254" autocomplete="email"></label><label><span data-label="3"></span><input name="subject" required maxlength="200"></label><label><span data-label="4"></span><textarea name="message" required maxlength="5000"></textarea></label><small data-label="11"></small><button type="submit" data-label="5"></button></form><div class="dc-actions"><button type="button" data-action="copy-email" data-label="6"></button><button type="button" data-action="copy-message" data-label="7"></button><button type="button" data-action="gmail" data-label="8"></button><button type="button" data-action="outlook" data-label="9"></button></div><p role="status" class="dc-status"></p>`;
  document.body.append(dialog);
  const form = dialog.querySelector('form');
  const fields = form.elements;
  const status = dialog.querySelector('.dc-status');
  let t = currentLanguage();
  let trigger = null;
  let lastSubject = '';
  function show(link) {
    t = currentLanguage();
    dialog.querySelector('h2').textContent = t[0];
    dialog.querySelectorAll('[data-label]').forEach(el => { el.textContent = t[Number(el.dataset.label)]; });
    dialog.querySelector('.dc-close').setAttribute('aria-label', t[10]);
    const raw = link.getAttribute('href') || '';
    const subject = new URLSearchParams(raw.split('?')[1] || '').get('subject') || t[12];
    if (fields.subject.value === '' || fields.subject.value === lastSubject) fields.subject.value = subject;
    lastSubject = subject;
    status.textContent = '';
    trigger = link;
    dialog.showModal();
  }
  function message() {
    return [fields.company.value, fields.email.value, fields.message.value].filter(Boolean).join('\n\n');
  }
  async function copy(value) {
    try { await navigator.clipboard.writeText(value); status.textContent = t[13]; }
    catch (_) {
      const box = document.createElement('textarea'); box.value = value; dialog.append(box); box.focus(); box.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
      if (ok) { box.remove(); status.textContent = t[13]; } else { status.textContent = t[14]; }
    }
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="mailto:"]');
    if (!link || !link.getAttribute('href').toLowerCase().startsWith('mailto:' + recipient)) return;
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!dialog.open) show(link);
  });
  dialog.addEventListener('click', event => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'close') dialog.close();
    if (action === 'copy-email') copy(recipient);
    if (action === 'copy-message') copy(fields.subject.value + '\n\n' + message());
    if (action === 'gmail' || action === 'outlook') {
      const params = new URLSearchParams({to:recipient,subject:fields.subject.value,body:message()});
      const url = action === 'gmail' ? 'https://mail.google.com/mail/?' + new URLSearchParams({view:'cm',fs:'1',su:fields.subject.value,to:recipient,body:message()}) : 'https://outlook.live.com/mail/0/deeplink/compose?' + params;
      window.open(url, '_blank', 'noopener,noreferrer');
    }
    if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); }
  });
  dialog.addEventListener('cancel', event => { event.stopPropagation(); });
  dialog.addEventListener('keydown', event => { if (event.key === 'Escape') event.stopPropagation(); });
  dialog.addEventListener('close', () => { if (trigger?.isConnected) trigger.focus(); });
})();
