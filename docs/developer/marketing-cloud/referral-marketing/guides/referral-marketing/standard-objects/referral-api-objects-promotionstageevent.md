---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: daaffe90ee6b782fe4e76588370e36e56791841e3215e6aa7d0d845e7e6a005d
title: PromotionStageEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/referral-api-objects-promotionstageevent.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-api-objects-promotionstageevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aac3297686f58ed552419862dc9fe2379ade569ea47e8b4af5890138d09c07e7
products:
  - Marketing
---

# PromotionStageEvent

Represents the event details associated with creating or updating a promotion stage, including information about the related promotion, promotion code, and target audience. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### `AudienceType`

**Type:** string

**Properties:** Create, Nillable

**Description:** The referral program advocate or referred party for whose activity the referral event was created.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `PromotionCode`

**Type:** string

**Properties:** Create, Nillable

**Description:** The code of the promotion for which the referral event was created.

### `PromotionId`

**Type:** reference

**Properties:** Create

**Description:** The ID of the referral promotion as part of which the referral event was created.

This field is a relationship field.

**Relationship Name:** Promotion

**Refers To:** Promotion

### `PromotionStageId`

**Type:** reference

**Properties:** Create

**Description:** The ID of the promotion stage during which the referral event was created.

This field is a relationship field.

**Relationship Name:** PromotionStage

**Refers To:** PromotionStage

### `PromotionStageName`

**Type:** string

**Properties:** Create, Nillable

**Description:** The name of the promotion stage during which the referral event was created.

### `ReferralId`

**Type:** reference

**Properties:** Create, Nillable

**Description:** The ID of the referral that's associated with the referral event.

This field is a relationship field.

**Relationship Name:** Referral

**Refers To:** Referral

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `TransactionJournalId`

**Type:** reference

**Properties:** Create, Nillable

**Description:** The ID of the transaction journal that represents the referral revent.

This field is a relationship field.

**Relationship Name:** TransactionJournal

**Refers To:** TransactionJournal

