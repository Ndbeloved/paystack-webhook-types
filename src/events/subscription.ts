import type { Authorization, Currency, Customer, Domain } from "../shared/common"

export type SubscriptionStatus = 'active' | 'non-renewing' | 'cancelled' | 'attention' | 'complete'
export type SubscriptionPlanInterval = 'daily' | 'weekly' | 'monthly' | 'annually'

export type SubscriptionEvents = 'subscription.create' | 'subscription.disable' | 'subscription.not_renew' | 'subscription.expiring_cards'

export interface SubscriptionData {
    id: number | null
    domain: Domain
    status: SubscriptionStatus
    subscription_code: string
    email_token: string | null
    amount: number
    cron_expression: string
    next_payment_date: string
    open_invoice: string | null
    integration: number | null
    authorization: Authorization
    customer: Customer
    invoices: any[] | null,
    invoices_history: any[] | null
    invoice_limit: number | null
    split_code: string | null
    created_at: string
    most_recent_invoice: any | null
}

export interface SubscriptionPlan {
    name: string
    plan_code: string
    description: string | null
    amount: number
    interval: SubscriptionPlanInterval
    send_invoices: boolean
    send_sms: boolean
    currency: Currency
}

/**
* Subscription plan information when event is "disable".
*
* @example
* {
*   "id": 67572,
    "name": "Monthly retainer",
    "plan_code": "PLN_gx2wn530m0i3w3m",
    "description": null,
    "amount": 50000,
    "interval": "monthly",
    "send_invoices": true,
    "send_sms": true,
    "currency": "NGN"
 * }
 */
export interface SubscriptionPlanWithId extends SubscriptionPlan {
  id: number
}

export interface SubscriptionPlanWithoutId extends SubscriptionPlan {
  id: null
}

/**
 * @description
 * A subscription has been created
 * @example
 * {
  "event": "subscription.create",
  "data": {
    "domain": "test",
    "status": "active",
    "subscription_code": "SUB_vsyqdmlzble3uii",
    "amount": 50000,
    "cron_expression": "0 0 28 * *",
    "next_payment_date": "2016-05-19T07:00:00.000Z",
    "open_invoice": null,
    "createdAt": "2016-03-20T00:23:24.000Z",
    "plan": {
      "name": "Monthly retainer",
      "plan_code": "PLN_gx2wn530m0i3w3m",
      "description": null,
      "amount": 50000,
      "interval": "monthly",
      "send_invoices": true,
      "send_sms": true,
      "currency": "NGN"
    },
    "authorization": {
      "authorization_code": "AUTH_96xphygz",
      "bin": "539983",
      "last4": "7357",
      "exp_month": "10",
      "exp_year": "2017",
      "card_type": "MASTERCARD DEBIT",
      "bank": "GTBANK",
      "country_code": "NG",
      "brand": "MASTERCARD",
      "account_name": "BoJack Horseman"
    },
    "customer": {
      "first_name": "BoJack",
      "last_name": "Horseman",
      "email": "bojack@horsinaround.com",
      "customer_code": "CUS_xnxdt6s1zg1f4nx",
      "phone": "",
      "metadata": {},
      "risk_action": "default"
    },
    "created_at": "2016-10-01T10:59:59.000Z"
  }
}
 */
export interface SubscriptionCreateEvent {
    event: 'subscription.create'
    data: SubscriptionData & {
        plan: SubscriptionPlanWithoutId
    }
}

/**
 * @description
 * A subscription on your account has been disabled
 * @example
 * {
  "event": "subscription.disable",
  "data": {
    "domain": "test",
    "status": "complete",
    "subscription_code": "SUB_vsyqdmlzble3uii",
    "email_token": "ctt824k16n34u69",
    "amount": 300000,
    "cron_expression": "0 * * * *",
    "next_payment_date": "2020-11-26T15:00:00.000Z",
    "open_invoice": null,
    "plan": {
      "id": 67572,
      "name": "Monthly retainer",
      "plan_code": "PLN_gx2wn530m0i3w3m",
      "description": null,
      "amount": 50000,
      "interval": "monthly",
      "send_invoices": true,
      "send_sms": true,
      "currency": "NGN"
    },
    "authorization": {
      "authorization_code": "AUTH_96xphygz",
      "bin": "539983",
      "last4": "7357",
      "exp_month": "10",
      "exp_year": "2017",
      "card_type": "MASTERCARD DEBIT",
      "bank": "GTBANK",
      "country_code": "NG",
      "brand": "MASTERCARD",
      "account_name": "BoJack Horseman"
    },
    "customer": {
      "first_name": "BoJack",
      "last_name": "Horseman",
      "email": "bojack@horsinaround.com",
      "customer_code": "CUS_xnxdt6s1zg1f4nx",
      "phone": "",
      "metadata": {},
      "risk_action": "default"
    },
    "created_at": "2020-11-26T14:45:06.000Z"
  }
}
 */
export interface SubscriptionDisableEvent {
    event: 'subscription.disable'
    data: SubscriptionData & {
        plan: SubscriptionPlanWithId
    }
}

/**
 * @description
 * A subscription on your account's status has changed to non-renewing. This means the subscription will not be charged on the next payment date
 * @example
 * {
  "event": "subscription.not_renew",
  "data": {
    "id": 317617,
    "domain": "test",
    "status": "non-renewing",
    "subscription_code": "SUB_d638sdiWAio7jnl",
    "email_token": "086x99rmqc4qhcw",
    "amount": 120000,
    "cron_expression": "0 0 8 10 *",
    "next_payment_date": null,
    "open_invoice": null,
    "integration": 116430,
    "plan": {
      "id": 103028,
      "name": "(1,200) - annually - [1 - Year]",
      "plan_code": "PLN_tlknnnzfi4w2evu",
      "description": "Subscription not_renewed for sub@notrenew.com",
      "amount": 120000,
      "interval": "annually",
      "send_invoices": true,
      "send_sms": true,
      "currency": "NGN"
    },
    "authorization": {
      "authorization_code": "AUTH_5ftfl9xrl0",
      "bin": "424242",
      "last4": "4081",
      "exp_month": "06",
      "exp_year": "2023",
      "channel": "card",
      "card_type": "mastercard debit",
      "bank": "Guaranty Trust Bank",
      "country_code": "NG",
      "brand": "mastercard",
      "reusable": true,
      "signature": "SIG_biPYZE4PgDCQUJMIT4sE",
      "account_name": null
    },
    "customer": {
      "id": 57199167,
      "first_name": null,
      "last_name": null,
      "email": "sub@notrenew.com",
      "customer_code": "CUS_8gbmdpvn12c67ix",
      "phone": null,
      "metadata": null,
      "risk_action": "default",
      "international_format_phone": null
    },
    "invoices": [],
    "invoices_history": [],
    "invoice_limit": 0,
    "split_code": null,
    "most_recent_invoice": null,
    "created_at": "2021-10-08T14:50:39.000Z"
  }
}
 */
export interface SubscriptionNotRenewingEvent {
    event: 'subscription.not_renew'
    data: SubscriptionData & {
        plan: SubscriptionPlanWithId
    }
}

/**
 * @description
 * Contains information on all subscriptions with cards that are expiring that month. Sent at the beginning of the month, to merchants using Subscriptions
 * @example
 * {
  "event": "subscription.expiring_cards",
  "data": [
    {
      "expiry_date": "12/2021",
      "description": "visa ending with 4081",
      "brand": "visa",
      "subscription": {
        "id": 94729,
        "subscription_code": "SUB_lejj927x2kxciw1",
        "amount": 44000,
        "next_payment_date": "2021-11-11T00:00:01.000Z",
        "plan": {
          "interval": "monthly",
          "id": 22637,
          "name": "Premium Service (Monthly)",
          "plan_code": "PLN_pfmwz75o021slex"
        }
      },
      "customer": {
        "id": 7808239,
        "first_name": "Bojack",
        "last_name": "Horseman",
        "email": "bojackhoresman@gmail.com",
        "customer_code": "CUS_8v6g420rc16spqw"
      }
    }
  ]
}
 */
export interface SubscriptionExpiringCardsEvent {
    event: 'subscription.expiring_cards'
    data: SubscriptionExpiringCardsEvent[]
}

export interface SubscriptionDataExpiringCards {
    /**
     * @example "12/2021"
     */
    expiry_date: string
    description: string
    brand: string
    subscription: {
        id: number
        subscription_code: string
        amount: number
        next_payment_date: string
        plan: {
            interval: SubscriptionPlanInterval
            id: number
            name: string
            plan_code: string
        }
    }
}