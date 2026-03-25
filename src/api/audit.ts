// src/api/audit.ts

export type AuditSubmitPayload = {
  fullName: string;
  websiteUrl: string;
  contactEmail: string;
};

export type AuditSubmitResponse = {
  ok: boolean;
  message?: string;
};

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function submitAudit(payload: AuditSubmitPayload): Promise<AuditSubmitResponse> {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: import.meta.env.WEB3FORMS_ACCESS_KEY,
      name: payload.fullName,
      email: payload.contactEmail,
      website: payload.websiteUrl,
    }),
  });

  const data = await res.json();

  if (!res.ok || !data.success) {
    throw new ApiError(data.message ?? 'Failed to send. Please try again.', res.status);
  }

  return { ok: true };
}
