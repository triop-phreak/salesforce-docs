---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ee40babf62e40328fc99c345b7df8f0f151615ded9acb2b4a1e840e5a445e88
title: ContactSuggestionInsight
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contactsuggestioninsight.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactsuggestioninsight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8300bd41bfa83c3728881ab5c542b90a70fe2b9f24de2af2feaabca878ab3cb
products:
  - Salesforce Platform
---

# ContactSuggestionInsight

Represents a suggestion for a new contact record.

## Version

Introduced in API version 42.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- To add or decline contact suggestions, users need a Sales Cloud Einstein license and edit access on accounts. As of the Spring ’20 release, Pardot and Sales Engagement users no longer have access to this object.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the related account.
- **Relationship name:** Account
- **Relationship type:** masterdetail
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AccountName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### Activity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Address

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The address of the suggested contact.

### City

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The city of the suggested contact.

### ContactTitle

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The title of the suggested contact.

### Country

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The country of the suggested contact.

### CountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### CreatedRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 43.0
- **Description:** The ID of the created contact record.
- **Relationship name:** CreatedRecord
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### Email

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The email address of the suggested contact.

### FirstName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The first name of the suggested contact.

### GeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Accuracy level of the geocode for the address. See Compound Field Considerations and Limitations for details on geolocation compound fields.

  **note:** This field is available in the API only.

### LastName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The last name of the suggested contact.

### LastOperationUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the user who last performed a related operation.
- **Relationship name:** LastOperationUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Latitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used in conjunction with `Longitude` to specify the precise geolocation of an address.

### Longitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used in conjunction with `Latitude` to specify the precise geolocation of an address.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Einstein Contact Suggestion.

### Phone

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The phone number of the suggested contact.

### PostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The postal code of the suggested contact.

### RationaleLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The reason why this entry is a suggested contact.

### Score

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### State

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The state of the suggested contact.

### StateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the suggested contact. Possible values include:

- New
- Pending
- Added
- Declined

### Street

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street of the suggested contact.

## Usage

This object is read-only and isn’t supported in workflows, triggers, process builder, or Visualforce pages.

