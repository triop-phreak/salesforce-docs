---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e89220c68c386a48a514f6848039b5d2645d9b18ad752a4ed69af3eac584f30
title: FinancialDealParty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-financialdealparty.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-financialdealparty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 703eb17b20d97c3409eff51db74f6432c0912f6ae2ed786e4f08a2a66dac8f49
products:
  - Financial Services
---

# FinancialDealParty

Represents the parties, such as partners and competitors, that are involved in the deal. This object is available in API version 52.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The contact ID of the party.

  This is a relationship field.

- **Relationship Name**: Contact
- **Relationship Type**: Lookup
- **Refers To**: Contact

### PartyType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The type of the party.
- **Possible values**:

  - `Company`
  - `Individual`

### FinancialDealId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The deal that's shared with the participant.

  This is a relationship field.

- **Relationship Name**: FinancialDeal
- **Relationship Type**: Lookup
- **Refers To**: FinancialDeal

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Aggregate, Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastStageChangeDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date of the last change made to the `Stage` field on this financial deal party record. This field is available in API version 54.0.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the party that's involved in the deal.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who created the relationship record.

  This is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### PartyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account ID of the party.

  This is a relationship field.

- **Relationship Name**: Party
- **Relationship Type**: Lookup
- **Refers To**: Account

### PartyRole

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The party's role in the deal.
- **Possible values**:

  - `Competitor`
  - `Partner`
  - `Syndicate`

### Stage

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The current stage of the party involved with the financial deal.
- **Possible values**:

  - `Confidential Information Memorandum Sent`
  - `Declined`
  - `Indication of Interest Sent`
  - `Letter of Intent Sent`
  - `Non-Disclosure Agreement Signed`
  - `Teaser Sent`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [FinancialDealPartyChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [FinancialDealPartyFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [FinancialDealPartyHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [FinancialDealPartyOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [FinancialDealPartyShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
