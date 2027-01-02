---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17449dc23db4ab6eb6719bf32ffbc82ed38356e455e4bcd7d0f7c864882669da
title: PartyFinclAssetAddlOwner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-partyfinclassetaddlowner.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-partyfinclassetaddlowner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f1e298ab52a45cf84452f3794f1af5fcd736f844b2f054d63783d5918b656f2
products:
  - Automotive
---

# PartyFinclAssetAddlOwner

Represents an additional owner of a financial asset. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Automotive and Vehicle and Asset Finance must be enabled.

## Fields

### `AccountId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account associated with the additional owner. This field is a relationship field.
-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### `ContactId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The contact associated with the additional owner. This field is a relationship field.
-   **Relationship Name**: Contact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date when a user referenced this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date when a user viewed this record.

### `Name`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The unique identifier of the party asset additional owner.

### `OwnershipSharePercent`

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of the asset ownership between the primary and additional owner.

### `PartyFinancialAssetId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The asset associated with the additional owner. This field is a relationship field.
-   **Relationship Name**: PartyFinancialAsset
-   **Relationship Type**: Lookup
-   **Refers To**: PartyFinancialAsset

### `SourceSystemIdentifier`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The unique identifier of the record in an external system.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [PartyFinclAssetAddlOwnerChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [PartyFinclAssetAddlOwnerFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [PartyFinclAssetAddlOwnerHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

