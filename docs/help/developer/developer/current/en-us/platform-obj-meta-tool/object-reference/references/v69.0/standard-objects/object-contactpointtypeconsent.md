---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd48969bce7824d2f52ca3c974f8418c84f0030ccbcb45a355615558cf32f490
title: ContactPointTypeConsent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contactpointtypeconsent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointtypeconsent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8975fc7f713d75851fccc8fc6a197c01780e11e96750ae5c2f4d92529a16c1a
products:
  - Salesforce Platform
---

# ContactPointTypeConsent

Represents consent for a contact point type, such as email or phone.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Data Protection and Privacy is enabled.

## Fields

### BusinessBrandId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** The ID of the Business Brand that the individual has given consent to for a contact point type. this is a relationship field.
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

### ContactPointType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Required. Represents the contact method you want to apply consent to.
- **Possible values:**
  - **Email** — Email
  - **MailingAddress** — MailingAddress
  - **Phone** — Phone
  - **Social** — Social
  - **Web** — Web

### DataUsePurposeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Represents the record for data use purpose that you want to associate this consent with.

This is a relationship field.
- **Relationship name:** DataUsePurpose
- **Relationship type:** relationship
- **Refers to:** [DataUsePurpose](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datausepurpose.html)

### DoubleConsentCaptureDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Date when double opt-in was captured.

### EffectiveFrom

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Date when consents starts.

### EffectiveTo

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Date when consent ends.

### EngagementChannelTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Required if a `ContactPointType` isn’t selected. Represents the contact method you want to apply consent to.

This is a relationship field.
- **Relationship name:** EngagementChannelType
- **Relationship type:** relationship
- **Refers to:** [EngagementChannelType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementchanneltype.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the contact point type consent record.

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
- **Description:** The ID of the Party Role for the individual you want to associate consent with. This is a polymorphic relationship field.
- **Relationship name:** PartyRole
- **Relationship type:** polymorphic
- **Refers to:** [Customer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-customer.html), [Seller](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-seller.html)

### PrivacyConsentStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Identify whether the individual associated with this record agrees to this form of contact.
- **Possible values:**
  - **NotSeen** — NotSeen
  - **Seen** — Seen
  - **OptIn** — OptIn
  - **OptInPending** — OptInPending — Available in API version 58.0 and later.
  - **OptOut** — OptOut
  - **OptOutPending** — OptOutPending — Available in API version 58.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ContactPointConsentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 47.0.

- [ContactPointTypeConsentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ContactPointTypeConsentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ContactPointTypeConsentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

