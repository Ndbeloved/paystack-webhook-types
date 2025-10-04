import type { Currency, Domain } from "../shared/common"
import type { Without } from "../shared/util"

export type TransferEvents = 'transfer.success' | 'transfer.failed' | 'transfer.reversed'

export type TransactionSource = 'balance'
export type TransferStatus = 'success' | 'failed' | 'pending' | 'reversed' | 'otp' | 'processing'

export interface TransferData {
    id: number
    amount: number
    createdAt: string
    currency: Currency
    domain: Domain
    failures: any | null
    integration: {
        id: number
        is_live: boolean
        business_name: string
        logo_path: string | null
    },
    reason: string
    reference: string
    source: TransactionSource
    source_details: string | null
    status: TransferStatus
    titan_code: string | null
    transfer_code: string
    transferred_at: string | null
    updatedAt: string | null,
    recipient: TransferRecipient
    session: {
        provider: string | null
        id: number | null
    }
    created_at: string
    updated_at: string
    fee_charged: number
    gateway_response: string
}

export interface TransferRecipient {
    id: number
    active: boolean
    currency: Currency
    description: string | null
    domain: Domain
    email: string | null
    integration: number
    metadata: Record<string, any> | null
    name: string
    recipient_code: string
    type: 'nuban' | 'mobile_money' | 'basa' | 'authorization'
    createdAt: string | null
    updatedAt: string | null
    is_deleted: boolean
    details: {
        authorization_code: string | null
        account_number: string | null
        account_name: string | null,
        bank_code: string | null
        bank_name: string | null
    }
    created_at: string | null
    updated_at: string | null
}

/**
 * @description
 * A successful transfer has been completed
 * @example
 * {
  "event": "transfer.success",
  "data": {
    "amount": 100000,
    "createdAt": "2025-08-04T10:32:40.000Z",
    "currency": "NGN",
    "domain": "test",
    "failures": null,
    "id": 860703114,
    "integration": {
      "id": 463433,
      "is_live": true,
      "business_name": "Paystack Demo",
      "logo_path": "https://public-files-paystack-prod.s3.eu-west-1.amazonaws.com/integration-logos/hpyxo8n1c7du6gxup7h6.png"
    },
    "reason": "Bonus for the week",
    "reference": "acv_9ee55786-2323-4760-98e2-6380c9cb3f68",
    "source": "balance",
    "source_details": null,
    "status": "success",
    "titan_code": null,
    "transfer_code": "TRF_v5tip3zx8nna9o78",
    "transferred_at": null,
    "updatedAt": "2025-08-04T10:32:40.000Z",
    "recipient": {
      "active": true,
      "createdAt": "2023-07-11T15:42:27.000Z",
      "currency": "NGN",
      "description": "",
      "domain": "test",
      "email": null,
      "id": 56824902,
      "integration": 463433,
      "metadata": null,
      "name": "Jekanmo Padie",
      "recipient_code": "RCP_gd9vgag7n5lr5ix",
      "type": "nuban",
      "updatedAt": "2023-07-11T15:42:27.000Z",
      "is_deleted": false,
      "details": {
        "authorization_code": null,
        "account_number": "9876543210",
        "account_name": null,
        "bank_code": "044",
        "bank_name": "Access Bank"
      }
    },
    "session": {
      "provider": null,
      "id": null
    },
    "fee_charged": 0,
    "gateway_response": null
  }
}
 */
export interface TransferSuccessEvent {
    event: 'transfer.success'
    data: Without<TransferData, 'created_at' | 'updated_at'>
}

/**
 * @description
 * A transfer you attempted has failed
 * @example
 * {
  "event": "transfer.failed",
  "data": {
    "amount": 200000,
    "currency": "NGN",
    "domain": "test",
    "failures": null,
    "id": 69123462,
    "integration": {
      "id": 100043,
      "is_live": true,
      "business_name": "Paystack"
    },
    "reason": "Enjoy",
    "reference": "1976435206",
    "source": "balance",
    "source_details": null,
    "status": "failed",
    "titan_code": null,
    "transfer_code": "TRF_chs98y5rykjb47w",
    "transferred_at": null,
    "recipient": {
      "active": true,
      "currency": "NGN",
      "description": null,
      "domain": "test",
      "email": "test@email.com",
      "id": 13584206,
      "integration": 100043,
      "metadata": null,
      "name": "Ted Lasso",
      "recipient_code": "RCP_cjcua8itre45gs",
      "type": "nuban",
      "is_deleted": false,
      "details": {
        "authorization_code": null,
        "account_number": "0123456789",
        "account_name": "Ted Lasso",
        "bank_code": "011",
        "bank_name": "First Bank of Nigeria"
      },
      "created_at": "2021-04-12T15:30:14.000Z",
      "updated_at": "2021-04-12T15:30:14.000Z"
    },
    "session": {
      "provider": "nip",
      "id": "74849400998877667"
    },
    "created_at": "2021-04-12T15:30:15.000Z",
    "updated_at": "2021-04-12T15:41:21.000Z"
  }
}
 */
export interface TransferFailedEvent {
    event: 'transfer.failed'
    data: Without<TransferData, 'fee_charged' | 'gateway_response' | 'createdAt'>
}

/**
 * @description
 * A transfer you attempted has been reversed
 * @example
 * {
  "event": "transfer.reversed",
  "data": {
    "amount": 10000,
    "currency": "NGN",
    "domain": "live",
    "failures": null,
    "id": 20615868,
    "integration": {
      "id": 100073,
      "is_live": true,
      "business_name": "Night's Watch Inc"
    },
    "reason": "test balance ledger elastic changes",
    "reference": "jvrjckwenm",
    "source": "balance",
    "source_details": null,
    "status": "reversed",
    "titan_code": null,
    "transfer_code": "TRF_js075pj9u07f34l",
    "transferred_at": "2020-03-24T07:14:00.000Z",
    "recipient": {
      "active": true,
      "currency": "NGN",
      "description": null,
      "domain": "live",
      "email": "jon@sn.ow",
      "id": 1476759,
      "integration": 100073,
      "metadata": null,
      "name": "JON SNOW",
      "recipient_code": "RCP_hmcj8ciho490bvi",
      "type": "nuban",
      "is_deleted": false,
      "details": {
        "authorization_code": null,
        "account_number": "0000000000",
        "account_name": null,
        "bank_code": "011",
        "bank_name": "First Bank of Nigeria"
      },
      "created_at": "2019-04-10T08:39:10.000Z",
      "updated_at": "2019-11-27T20:43:57.000Z"
    },
    "session": {
      "provider": "nip",
      "id": "110006200324071331002061586801"
    },
    "created_at": "2020-03-24T07:13:31.000Z",
    "updated_at": "2020-03-24T07:14:55.000Z"
  }
}
 */
export interface TransferReversedEvent {
    event: 'transfer.reversed'
    data: Without<TransferData,
     'fee_charged' | 'gateway_response' | 'createdAt'>
}