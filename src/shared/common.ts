export interface Customer {
    id: number
    first_name: string | null
    last_name: string | null
    email: string
    customer_code: string
    phone: string | null
    metadata: Record<string, any> | null
    risk_action: string
    international_format_phone: string | null
}

export interface Authorization {
    authorization_code: string
    bin: string
    last4: string
    exp_month: string
    exp_year: string
    channel: 'card' | 'bank' | 'ussd' | 'qr' | 'mobile_money' | 'bank_transfer'
    card_type: string
    bank: string
    country_code: string
    brand: string
    reusable: boolean
    signature: string | null
    account_name: string | null
}

export type WebhookStatus = 'success' | 'failed' | 'pending' | 'abandoned'
export type Currency = 'NGN' | 'GHS' | 'ZAR' | 'USD'
export type Domain = 'test' | 'live'