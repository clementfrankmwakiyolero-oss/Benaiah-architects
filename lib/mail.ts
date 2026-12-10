/**
 * Transactional e-mail.
 *
 * When RESEND_API_KEY is set, messages go out through Resend's HTTP API.
 * Without a key (local development, previews) the message is written to the
 * server log so every flow stays testable. A failed send never throws: the
 * visitor's inquiry or account is already saved.
 */

type MailInput = {
  to: string | string[]
  subject: string
  html: string
  text?: string
  replyTo?: string
}

const FROM =
  process.env.EMAIL_FROM ||
  'Benaiah Jewelry Architects <onboarding@resend.dev>'

export async function sendEmail({ to, subject, html, text, replyTo }: MailInput) {
  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    console.info(
      `[email:dev] to=${Array.isArray(to) ? to.join(', ') : to} subject="${subject}"\n${text ?? html.replace(/<[^>]+>/g, ' ')}`,
    )
    return { sent: false as const }
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM,
        to: Array.isArray(to) ? to : [to],
        subject,
        html,
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    })

    if (!response.ok) {
      console.error(`[email] delivery failed (${response.status}) for ${to}`)
      return { sent: false as const }
    }

    return { sent: true as const }
  } catch (error) {
    console.error('[email] could not reach the mail service', error)
    return { sent: false as const }
  }
}

export function emailLayout(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;padding:32px;background:#f6f4f1;font-family:Helvetica,Arial,sans-serif;color:#111827">
  <div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:16px;padding:32px">
    <p style="letter-spacing:.18em;text-transform:uppercase;font-size:11px;color:#d4a04a;margin:0 0 22px">Benaiah Jewelry Architects</p>
    <h1 style="font-size:22px;font-weight:600;margin:0 0 14px">${title}</h1>
    <div style="font-size:15px;line-height:1.65;color:#4b5563">${body}</div>
    <p style="margin:26px 0 0;font-size:12px;color:#9ca3af">Gateway Mall, Area 47, Lilongwe, Malawi</p>
  </div></body></html>`
}

/** Admins receive new inquiries and order requests. */
export function adminEmail(): string | null {
  return process.env.ADMIN_EMAIL || null
}
