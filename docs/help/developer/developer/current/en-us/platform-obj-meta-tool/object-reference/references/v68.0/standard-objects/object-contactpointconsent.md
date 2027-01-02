---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a73158ebd477358a1bd7878972fc57052655a58b651696317d592dd240a09816
title: ContactPointConsent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contactpointconsent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointconsent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: deb390f367c996c19ae7a00706757ff5cabf6fc30996a9ed225a323196fddbb8
products:
  - Salesforce Platform
---
# ContactPointConsent

Represents a customer's consent to be contacted via a specific contact point, such as an email address or phone number.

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
- **Description:** The ID of the Business Brand that the individual has given consent to for a contact point. This is a relationship field.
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

### ContactPointId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the contact point record through which the customer is consenting to be contacted.

This is a polymorphic relationship field.
- **Relationship name:** ContactPoint
- **Relationship type:** polymorphic
- **Refers to:** [ContactPointAddress](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointaddress.html), [ContactPointEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointemail.html), [ContactPointOttSvc](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointottsvc.html), [ContactPointPhone](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointphone.html), ContactPointSocial

### DataUsePurposeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the data use purpose record that you want to associate this consent with.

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
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** EngagementChannelType
- **Relationship type:** relationship
- **Refers to:** [EngagementChannelType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementchanneltype.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the contact point type consent record.

### PartyId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** The unique ID of the Individual who is providing the consent.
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
- **Description:** Required. Identifies whether the individual or person account associated with this record agrees to this form of contact.
- **Possible values:**
  - **NotSeen** — NotSeen
  - **OptIn** — OptIn
  - **OptInPending** — OptInPending — Available in API version 58.0 and later.
  - **OptOut** — OptOut
  - **Seen** — Seen

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ContactPointConsentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ContactPointConsentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ContactPointConsentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ContactPointConsentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

