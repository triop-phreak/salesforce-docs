---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88479e81db41e70e7490fc4cdca4ed83f9f66c6585490e8a70d8ac7c4c870134
title: PartyFinclAssetAddlOwner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-sforce-api-objects-partyfinclassetaddlowner.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-sforce-api-objects-partyfinclassetaddlowner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9dcbe80fb89b77569cc81a93c42284a1800177c20804e5e59c5f6c1f4040dd0b
products:
  - Financial Services
---



# PartyFinclAssetAddlOwner

Represents information about the additional owner of an asset. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This is a standard object and is available only when you turn on the Financial Account Management Standard Objects setting.

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account associated with the additional owner.

  This field is a relationship field.

- **Relationship Name**: Account
- **Relationship Type**: Lookup
- **Refers To**: Account

### ApplicantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The applicant associated with the additional owner of the financial asset.

  This field is a relationship field.

- **Relationship Name**: Applicant
- **Relationship Type**: Lookup
- **Refers To**: Applicant

### ContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The contact associated with the additional owner.

  This field is a relationship field.

- **Relationship Name**: Contact
- **Relationship Type**: Lookup
- **Refers To**: Contact

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date when a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date when a user viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the record.

### OwnershipSharePercent

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The percentage of the asset ownership between the primary and additional owner.

### PartyFinancialAssetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The asset associated with the additional owner.

  This field is a relationship field.

- **Relationship Name**: PartyFinancialAsset
- **Relationship Type**: Lookup
- **Refers To**: PartyFinancialAsset

### PartyProfileId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The party profile associated with the additional owner of the financial asset.

  This field is a relationship field.

- **Relationship Name**: PartyProfile
- **Relationship Type**: Lookup
- **Refers To**: PartyProfile

### SourceSystemIdentifier

- **Type**: external lookup
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The unique identifier of the additional owner of the party asset in an external system.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartyFinclAssetAddlOwnerChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [PartyFinclAssetAddlOwnerFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PartyFinclAssetAddlOwnerHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
