import { ChargeSuccessEvent, ChargeFailedEvent, PaystackWebhookEvent} from '../src'

describe('Charge Events', ()=>{
    it('should accept valid charge.success event', ()=> {
        const event: ChargeSuccessEvent = {
            event: 'charge.success',
            data: {
                id: 123456,
                domain: 'test',
                status: 'success',
                reference: 'ref_123',
                amount: 10000,
                message: null,
                gateway_response: 'Successful',
                paid_at: '2024-01-01T00:00:00.000Z',
                created_at: '2024-01-01T00:00:00.000Z',
                channel: 'card',
                currency: 'NGN',
                ip_address: '127.0.0.1',
                metadata: {},
                log: {
                    start_time: 123,
                    time_spent: 5,
                    attempts: 1,
                    authentication: '0xa373jOpL...',
                    errors: 0,
                    success: true,
                    mobile: false,
                    input: [],
                    history: [],
                },
                fees: 150,
                fees_split: null,
                authorization: {
                    authorization_code: 'AUTH_123',
                    bin: '408408',
                    last4: '4081',
                    exp_month: '12',
                    exp_year: '2030',
                    channel: 'card',
                    card_type: 'visa',
                    bank: 'Test Bank',
                    country_code: 'NG',
                    brand: 'visa',
                    reusable: true,
                    signature: 'SIG_123',
                    account_name: null,
                },
                customer: {
                    id: 123,
                    first_name: 'John',
                    last_name: 'Doe',
                    email: 'john@example.com',
                    customer_code: 'CUS_123',
                    phone: '+2348012345678',
                    metadata: null,
                    risk_action: 'default',
                    international_format_phone: null,
                },
                plan: null,
                split: {},
                order_id: null,
                requested_amount: 10000,
                pos_transaction_data: null,
                source: null,
                fees_breakdown: null,
            },
        }
        expect(event.event).toBe('charge.success')
        expect(event.data.amount).toBe(10000)
    })

    it('should type-check event discriminator', ()=>{
        const event: PaystackWebhookEvent = {
            event: 'charge.success',
            data: {} as any
        }

        if(event.event === 'charge.success'){
            expect(event.data).toBeDefined()
        }
    })
})