---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bf837ffd767a18a0bbc92cdfa66113cfbe2a409d2633efcef4e7a566bc6fd65
title: CommSubscriptionConsent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-commsubscriptionconsent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscriptionconsent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acc360d990f9b4b23033321163d1d1dcfe44f104ba98cb90f386fce296f0b255
products:
  - Salesforce Platform
---

# CommSubscriptionConsent

Represents a customer’s consent to a communication subscription.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BusinessBrandId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** The ID of the Business Brand that the individual has given consent to for a communication subscription. This is a relationship field.
- **Relationship name:** BusinessBrand
- **Relationship type:** relationship
- **Refers to:** [BusinessBrand](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businessbrand.html)

### BusinessContextId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Relationship name:** BusinessContext
- **Relationship type:** relationship
- **Refers to:** FinancialAccount

### CommSubscriptionChannelTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the associated communication subscription channel type record.

This is a relationship field.
- **Relationship name:** CommSubscriptionChannelType
- **Relationship type:** relationship
- **Refers to:** [CommSubscriptionChannelType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscriptionchanneltype.html)

### ConsentCapturedDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Required. Date when the customer’s consent was captured.

### ConsentCapturedSource

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. Source through which consent was captured. For example, user@example.com or www.example.com.

### ConsentGiverId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the person who gave consent to the communication subscription on behalf of the contact point.

This is a polymorphic relationship field.
- **Relationship name:** ConsentGiver
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Individual](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individual.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

  **note:** If the contact point gave consent, don't use `ConsentGiverId`.

### ContactPointId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the contact point, such as an Individual or person account, associated with the communication subscription consent.

This is a polymorphic relationship field.
- **Relationship name:** ContactPoint
- **Relationship type:** polymorphic
- **Refers to:** [ContactPointAddress](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointaddress.html), [ContactPointEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointemail.html), [ContactPointOttSvc](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointottsvc.html), [ContactPointPhone](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointphone.html), ContactPointSocial

### ContactPointValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** The value of the contact point.

### DataUsePurposeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 57.0
- **Description:** Represents the record for data use purpose that you want to associate this consent with.

This is a relationship field.
- **Relationship name:** DataUsePurpose
- **Relationship type:** relationship
- **Refers to:** [DataUsePurpose](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datausepurpose.html)

### EffectiveFromDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. Date when consent starts.

### EffectiveToDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Date when consent ends. This field is restricted by field-level security.

### EngagementChannelTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 57.0
- **Description:** Represents the contact method you want to apply consent to.

This is a relationship field.
- **Relationship name:** EngagementChannelType
- **Relationship type:** relationship
- **Refers to:** [EngagementChannelType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementchanneltype.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Name of the communication subscription consent record.

### PartyId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** Represents the record based on the Individual object that you want to associate consent with.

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
- **Introduced:** API version 57.0
- **Description:** Identifies whether the individual or person account associated with this record agrees to this form of contact.

The default value is `NotSeen`.
- **Possible values:**
  - **NotSeen** — NotSeen
  - **OptIn** — OptIn
  - **OptInPending** — OptInPending — Available in API version 58.0 and later.
  - **OptOut** — OptOut
  - **OptOutPending** — OptOutPending — Available in API version 58.0 and later.
  - **Seen** — Seen

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CommSubscriptionConsentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 49.0.

- [CommSubscriptionConsentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [CommSubscriptionConsentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [CommSubscriptionConsentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [CommSubscriptionConsentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

