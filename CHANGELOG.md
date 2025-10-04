# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

---

## [Unreleased]

---

## [0.1.0] - 2025-10-03
### Added
- Initial release of **@types/paystack-webhook-types**
- Strongly typed webhook event payloads:
  - `charge.success`
  - `charge.failed`
  - `subscription.create`
  - `subscription.disable`
  - `subscription.not_renew`
  - `subscription.expiring_cards`
  - `transfer.success`
  - `transfer.failed`
  - `transfer.reversed`
- Utility types for event extraction (`ExtractEvent`)
- Event types (`Events`)
- Shared types for `Customer`, `Authorization`, `WebhookStatus`.
