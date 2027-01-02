---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab5699017194578f99a002c0c09976dce24e5bc98b42289a0f4f75131badee9c
title: ContactPointPhone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contactpointphone.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointphone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57e5a27d7c6b908ef9d4a51ab001e8ce5aa0b6d5b3ec78954e9ae2655b33e527
products:
  - Salesforce Platform
---
# ContactPointPhone

Represents a contact’s phone number, which is associated with an individual or person account.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Data Protection and Privacy is enabled.

## Fields

### ActiveFromDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date when the contact’s phone number became active.

### ActiveToDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date when the contact’s phone number is no longer active.

### AreaCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The area code of the phone number’s location for the contact.

### BestTimeToContactEndTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The latest time to contact the individual.

### BestTimeToContactStartTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The earliest time to contact the individual.

### BestTimeToContactTimezone

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The timezone applied to the best time to contact the individual.

### ExtensionNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The phone number extension for the contact.

### FormattedInternationalPhoneNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The internationally recognized format for the contact’s phone number.

### FormattedNationalPhoneNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The nationally recognized format for the contact’s phone number.

### IsBusinessPhone

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether a contact’s phone number is a business number (`true`) or not (`false`).
- **Default value:** false

### IsFaxCapable

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether a contact’s phone number is a fax number (`true`) or not (`false`).
- **Default value:** false

### IsPersonalPhone

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether a contact’s phone number is a personal number (`true`) or not (`false`).
- **Default value:** false

### IsPrimary

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether a contact’s phone number is their primary number (`true`) or not (`false`).
- **Default value:** false

### IsSmsCapable

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether a contact’s phone number can receive text messages (`true`) or not (`false`).
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** Required. The name of the contact point phone record.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the contact’s parent. Only an individual or account can be a contact’s parent.

This is a polymorphic relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Individual](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individual.html)

### PhoneType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of phone number for the contact.
- **Possible values:**
  - **Home** — Home
  - **Mobile** — Mobile

### PreferenceRank

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** Specify how this phone numbers ranks in terms of preference among the contact’s other phone numbers.

### TelephoneNumber

- **Type:** phone
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The phone number for the contact.

### UsageType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** Specify the usage type of this number. For instance, whether it’s a work phone or a home phone.
- **Possible values:**
  - **Home** — Home
  - **Temp** — Temp
  - **Work** — Work

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ContactPointConsentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ContactPointPhoneHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ContactPointPhoneOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ContactPointPhoneShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

