# ELiDE booking email backend

The Google Apps Script backend is deployed under `elidestudio.contact@gmail.com` and connected **only to the local review-site copy** on `review/site-fixes`. The production website has not been pushed, merged, or deployed. No enquiry data or test email has been submitted, so inbox delivery has not been end-to-end verified.

## Confirmed deployment

- **Project:** ELiDE Booking Form
- **Script ID:** `1ju4A8i0jmfagdOM7_oVmPhZVtUj_TzRiosVm317mjHIzUu7vaF3IEUTS`
- **Version:** 1, deployed 5 November 2026 at 09:48 Singapore time
- **Type:** Web app
- **Execute as:** Me — `elidestudio.contact@gmail.com`
- **Who has access:** Anyone
- **Only OAuth scope:** `https://www.googleapis.com/auth/script.send_mail` (Google displayed “Send email as you.”)
- **Fixed recipient:** `elidestudio.contact@gmail.com`
- **Endpoint:** `https://script.google.com/macros/s/AKfycbxMwxPk_TCe2g0GyVZfdEVCjQw-wNugEqoW_fs0m8GqhpKquwL6SVszZIVGq_PBWOHk/exec`
- **Editor:** https://script.google.com/home/projects/1ju4A8i0jmfagdOM7_oVmPhZVtUj_TzRiosVm317mjHIzUu7vaF3IEUTS/edit

Google confirmed “Deployment successfully updated.” The owner completed the Google security/authorization flow for this owner-created, unverified script. No paid feature was selected.

## Form and safeguards

The form asks for Name, Contact, Service, and an optional Message. The backend validates and length-limits the fields, sends only to the fixed studio inbox, and uses an email-shaped contact as the Reply-To address. It does not request access to read Gmail, Drive, contacts, or calendars, and does not save enquiries in a Sheet/database.

The script keeps only a hashed contact key in cache for ten minutes to dampen accidental repeat sends. A honeypot reduces casual bots. The site validates Google's response origin and a random per-submission request ID to receive status through Apps Script's nested iframe. It reports unconfirmed delivery on a timeout rather than claiming success.

The public endpoint can be called by anyone who obtains its URL. These safeguards cannot prevent all spam or quota exhaustion. Website publication remains a separate approval step.

## No-cost limits

This uses the no-cost consumer Google Apps Script service, not a paid form provider. Google's documented consumer quota is 100 email recipients per day, shared with other Apps Script activity on the account; quotas reset 24 hours after the first request and may change. There is no Web3Forms-style 250-per-month limit in this integration. The script reports a quota failure instead of claiming a successful send.

## Verification completed

Source syntax and manifest JSON were checked locally, Google parsed the doPost handler and saved the code, the deployment confirmation was inspected, and the local form configuration was checked without submitting. A successful inbox-delivery test is still outstanding and requires the owner's separate permission to send an enquiry.

## Official references

- [Apps Script web apps](https://developers.google.com/apps-script/guides/web) — execution identity and deployment access.
- [Apps Script quotas](https://developers.google.com/apps-script/guides/services/quotas) — consumer email-recipient limit and quota-reset notes.
- [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) — send-email scope and Reply-To support.
- [HTML Service restrictions](https://developers.google.com/apps-script/guides/html/restrictions) — sandboxed iframe behavior.
