---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60c4812e12655ef3ede79150b8dcf0feafaec83c019500d5c50b355fd7e7d845
title: InvoiceProcessedDetailEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-invoiceprocesseddetailevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-invoiceprocesseddetailevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4992eb0b61b5e7e196ed38f4716c9f4352087eaf2c7b85ec88c92b884669e02
products:
  - Salesforce Platform
---

# InvoiceProcessedDetailEvent

Notifies subscribers of the results of an attempt to create an invoice from billing schedules as part of `/commerce/billing/invoices`. InvoiceProcessedDetailEvent contains the results of an attempt to create an invoice from one or more billing schedules that share a grouping key. Each InvoiceProcessedDetailEvent for an action is grouped within the parent object InvoiceProcessedEvent. This object is available in API version 55.0 and later.

## Supported Calls

`describeSObjects()`

## Event Delivery Allocation Enforced

No

## Special Access Rules

This object is available when Subscription Management is enabled.

## Fields

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `InvoiceErrorDetailEvents`

**Type:** InvoiceErrorDetailEvent[]

**Properties:** Nillable

**Description:** A list of errors that occurred while attempting to create the invoice.

### `InvoiceId`

**Type:** reference

**Properties:** Nillable

**Description:** The ID of the new invoice. This field is a relationship field that refers to an invoice.

**Relationship Name:** Invoice

**Relationship Type:** Lookup

**Refers To:** Invoice

### `InvoiceStatus`

**Type:** string

**Properties:** Nillable

**Description:** The value of the Status field on the invoice.

### `IsSuccess`

**Type:** boolean

**Properties:** Defaulted on create

**Description:** Indicates whether the invoice creation attempt was successful. The default value is `false`.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

