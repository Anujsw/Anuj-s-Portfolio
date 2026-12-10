export interface InquiryPayload {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface InquiryResult {
  ok: boolean;
  id?: string;
  receivedAt?: string;
  message?: string;
  error?: string;
}

/** Sends a contact message to the backend and returns its stored reference. */
export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResult> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  let result: InquiryResult = { ok: false };
  try {
    result = (await response.json()) as InquiryResult;
  } catch {
    result = { ok: false };
  }

  if (!response.ok || !result.ok) {
    throw new Error(result.error || 'Could not submit your message right now.');
  }

  return result;
}
