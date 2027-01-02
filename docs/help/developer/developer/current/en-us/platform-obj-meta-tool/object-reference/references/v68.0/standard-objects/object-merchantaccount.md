---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 931d7962bc61cab159c8bb78d25fed290af9075fa306b40b37b694574334f654
title: MerchantAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-merchantaccount.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-merchantaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00761c536c84b4400dc9eff836ba0d8a6c430146a478c0c0af2a00f4bebecca7
products:
  - Salesforce Platform
---
# MerchantAccount

A type of bank account that lets a merchant accept payments from a variety of payment methods, including credit or debit cards, or digital wallets. A Salesforce Payments merchant account is linked to an underlying payment gateway to process payments

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access Salesforce Payments objects, you must have a Salesforce Payments license and Payments must be enabled for your org. Salesforce Payments objects are available only in Lightning Experience.

## Fields

### AccountDescription

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Information about the merchant account.

### CountryIsoCode

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 58.0
- **Description:** Country where the legal entity representing the account is.

### DefaultTapToPayLocation

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0

### Mode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The operational mode of the merchant account. This field determines the account’s ability to accept payments. For production, the account must be in Live mode.
- **Possible values:**
  - **Connected** — Connected — Merchant account is active but it can’t accept payments. This option is only valid in production orgs.
  - **Live** — Live — Merchant account is active and can accept payments. This option is only valid in production orgs.
  - **Test** — Test — Merchant account is active but not able to accept payments. This option is only valid in sandbox orgs, and the account can accept only test transactions.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the merchant account.

### PaymentStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 58.0
- **Description:** Merchant account is active and can accept payments.

The default value is `Disabled`.
- **Possible values:**
  - **Disabled** — Disabled (default)
  - **Enabled** — Enabled
- **Default value:** Disabled

### PayoutStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 58.0
- **Description:** Money can be moved from the payment provider account to the designated merchant account.

The default value is `Disabled`.
- **Possible values:**
  - **Disabled** — Disabled (default)
  - **Enabled** — Enabled
- **Default value:** Disabled

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates the state of the merchant account.
- **Possible values:**
  - **Active** — Active — The merchant account can accept payments.
  - **Complete** — Complete — `PaymentStatus` and `DepositStatus` are enabled and all the required information is provided.
  - **Enabled** — Enabled — `PaymentStatus` and `PayoutStatus` are enabled, but the payment provider requires more information later. If the merchant doesn't provide the information, then the account becomes restricted. The time limit that the merchant has to provide the information is longer than the `RestrictedSoon` state.
  - **Pending** — Pending — The merchant account exists but it can’t accept payments. This option maintains backward compatibility for accounts that were created with API version 55.0 and earlier.
  - **Rejected** — Rejected — The account is rejected and an explanation is provided.
  - **Restricted** — Restricted — `PaymentStatus`, `PayoutStatus`, or both are disabled, so the merchant account’s operation is limited.
  - **Restricted Soon** — Restricted Soon — `PaymentStatus` and `PayoutStatus` are enabled, but the payment provider requires more information. If the merchant doesn't provide the information in a specific time period, then the account becomes restricted.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MerchantAccountChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [MerchantAccountFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [MerchantAccountHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [MerchantAccountOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [MerchantAccountShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

