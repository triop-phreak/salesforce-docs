---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f26e91126772f4124d53922d30a68b5f27c3c5e29e7da08ced05f968d297add2
title: PartyConsent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-partyconsent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partyconsent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cffb5bf3d2446db39b76713a9c796b4a7b359415f761f6fdb6345d7cb365c4db
products:
  - Salesforce Platform
---
# PartyConsent

Represents consent preferences for an individual.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Action

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The action that the Individual is consenting to.
- **Possible values:**
  - **CrossDevice** — CrossDevice
  - **DataCollection** — DataCollection
  - **Reidentification** — Reidentification
  - **Segment** — Segment
  - **ShareData** — ShareData
  - **Target** — Target

### BusinessBrandId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Relationship name:** BusinessBrand
- **Relationship type:** relationship
- **Refers to:** [BusinessBrand](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businessbrand.html)

### CaptureContactPointType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Required. Indicates how you captured consent.
- **Possible values:**
  - **Email** — Email
  - **MailingAddress** — MailingAddress
  - **Phone** — Phone
  - **Social** — Social
  - **Web** — Web

### CaptureDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Required. Date when consent was captured.

### CaptureSource

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. Indicates how you captured consent. For example, a website or online form.

### DataUsePurposeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 57.0
- **Relationship name:** DataUsePurpose
- **Relationship type:** relationship
- **Refers to:** [DataUsePurpose](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datausepurpose.html)

### DoubleConsentCaptureDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The specific date and time the consent was confirmed for the data subject via a secondary verification method (for example, clicking a link in a confirmation email). Essential for high-standard Double Opt-In audit trails.

### EffectiveFrom

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date the data subject's consent becomes valid. Use this field to track the beginning of the legal period for which the party has agreed to data processing or communication.

### EffectiveTo

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date the data subject's consent expires or is scheduled to end. This field helps automate compliance by identifying when consent should no longer be honored.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the party consent record.

### PartyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. Represents the record based on the Individual object you want to associate consent with.

This is a relationship field.
- **Relationship name:** Party
- **Relationship type:** relationship
- **Refers to:** [Individual](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individual.html)

### PartyRoleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Relationship name:** PartyRole
- **Relationship type:** polymorphic
- **Refers to:** [Customer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-customer.html), [Seller](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-seller.html)

### PrivacyConsentStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Identifies whether the individual associated with this record agrees to this form of contact.
- **Possible values:**
  - **NotSeen** — NotSeen
  - **OptIn** — OptIn
  - **OptInPending** — OptInPending — Available in API version 58.0 and later.
  - **OptOut** — OptOut
  - **OptOutPending** — OptOutPending — Available in API version 58.0 and later.
  - **Seen** — Seen

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PartyConsentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [PartyConsentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PartyConsentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [PartyConsentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [PartyConsentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

