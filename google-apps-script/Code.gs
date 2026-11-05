const RECIPIENT = 'elidestudio.contact@gmail.com';
const CONTACT_COOLDOWN_SECONDS = 600;

/** Public booking endpoint. No enquiry records are stored in a Sheet/database. */
function doPost(e) {
  const params = (e && e.parameter) ? e.parameter : {};
  const requestId = cleanLine_(params.requestId, 100);
  let cooldownKey = '';
  let reserved = false;
  try {
    if (!/^[a-zA-Z0-9_-]{16,100}$/.test(requestId)) {
      return response_(false, 'Invalid submission token. Please reload the form.', requestId);
    }
    // Honeypot: silently acknowledge bots without sending mail.
    if (cleanLine_(params.companyWebsite, 200)) {
      return response_(true, 'Thank you. Your enquiry has been received.', requestId);
    }
    const name = cleanLine_(params.name, 100);
    const contact = cleanLine_(params.contact, 200);
    const service = cleanLine_(params.service, 120);
    const message = cleanMessage_(params.message, 2000);
    if (!name || !contact || !service) {
      return response_(false, 'Please complete your name, contact, and service.', requestId);
    }
    if (MailApp.getRemainingDailyQuota() < 1) {
      return response_(false, 'Email delivery has reached its daily Google limit. Please email elidestudio.contact@gmail.com directly.', requestId);
    }
    cooldownKey = contactKey_(contact);
    if (!reserveContact_(cooldownKey)) {
      return response_(false, 'An enquiry from this contact was just received. Please wait a few minutes before trying again.', requestId);
    }
    reserved = true;
    const email = {
      to: RECIPIENT,
      subject: 'New booking enquiry — ' + service,
      body: [
        'New booking enquiry for ELiDE Studio', '',
        'Name: ' + name, 'Contact: ' + contact, 'Service: ' + service, '',
        'Message:', message || '(No message provided)'
      ].join('\n'),
      name: 'ELiDE booking form'
    };
    if (isEmail_(contact)) email.replyTo = contact;
    MailApp.sendEmail(email);
    return response_(true, 'Thank you — your enquiry was sent. We will contact you to confirm a time.', requestId);
  } catch (error) {
    if (reserved) CacheService.getScriptCache().remove(cooldownKey);
    console.error('Booking email failed: ' + error);
    return response_(false, 'Sorry, we could not send this right now. Please email elidestudio.contact@gmail.com.', requestId);
  }
}

function cleanLine_(value, maxLength) {
  return String(value || '').replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ').trim().slice(0, maxLength);
}
function cleanMessage_(value, maxLength) {
  return String(value || '').replace(/\u0000/g, '').replace(/\r\n?/g, '\n')
    .trim().slice(0, maxLength);
}
function isEmail_(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
function contactKey_(contact) {
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,
    contact.toLowerCase(), Utilities.Charset.UTF_8);
  return 'booking-contact-' + Utilities.base64EncodeWebSafe(digest).slice(0, 32);
}
function reserveContact_(key) {
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    const cache = CacheService.getScriptCache();
    if (cache.get(key)) return false;
    cache.put(key, '1', CONTACT_COOLDOWN_SECONDS);
    return true;
  } finally {
    lock.releaseLock();
  }
}
function response_(ok, message, requestId) {
  const payload = JSON.stringify({type: 'elide-booking-response', ok: Boolean(ok),
    message: String(message), requestId: String(requestId)}).replace(/</g, '\\u003c');
  // HtmlService nests its own sandboxed iframe, so address the top-level site.
  // The site validates the Google origin and a per-submission random requestId.
  const html = '<!doctype html><html><head><meta charset="utf-8"></head><body>' +
    '<script>window.top.postMessage(' + payload + ', "*");</script></body></html>';
  return HtmlService.createHtmlOutput(html)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
