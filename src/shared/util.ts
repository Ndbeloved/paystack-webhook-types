import type { PaystackWebhookEvent } from "../webhook"

export type Without<T, K extends keyof T> = Omit<T, K> & {
  [P in K]?: never
}

/**
 * Extract event type from event name
 * @example
 * type ChargeSuccess = ExtractEvent<'charge.success'>
 */
export type ExtractEvent<T extends PaystackWebhookEvent['event']> = Extract<
  PaystackWebhookEvent,
  { event: T }
>;