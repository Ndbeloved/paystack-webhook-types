import type { ChargeEvents, ChargeFailedEvent, ChargeSuccessEvent } from "./events/charge"
import type { SubscriptionCreateEvent, SubscriptionDisableEvent, SubscriptionEvents, SubscriptionExpiringCardsEvent, SubscriptionNotRenewingEvent } from "./events/subscription"
import type { TransferEvents, TransferFailedEvent, TransferReversedEvent, TransferSuccessEvent } from "./events/transfer"

export type PaystackWebhookEvent = 
    | ChargeSuccessEvent
    | ChargeFailedEvent
    | SubscriptionCreateEvent
    | SubscriptionDisableEvent
    | SubscriptionNotRenewingEvent
    | SubscriptionExpiringCardsEvent
    | TransferSuccessEvent
    | TransferFailedEvent
    | TransferReversedEvent

export type Events = ChargeEvents
    | SubscriptionEvents
    | TransferEvents