---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27136a4ccdd0fbad967a64eb32c1d1f81e4f332f0fc7bd19c383450c93a5e75c
title: AssetTitleParty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-assettitleparty.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-assettitleparty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64b5b61a4fef1ddd4d75e5ac3ddac1d2f38e7d32270fe70b1175e4e86389d0fc
products:
  - Automotive
---

# AssetTitleParty

Represents the relationship between an account, a contact, or a user and an asset title. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `EffectiveEndDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until when the party is associated with the asset title.

### `EffectiveStartDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date from when the party is associated with the asset title.

### `IsActive`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Identifies if the title and party relationship is active (true) or not (false). The default value is `false`.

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
-   **Description**: The autopopulated name of the Asset Title Party record.

### `PartyId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The party associated with the asset title. A party can be an account, a user, or a contact. This field is a polymorphic relationship field.
-   **Relationship Name**: Party
-   **Relationship Type**: Lookup
-   **Refers To**: Account, Contact, User

### `PartyRole`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the role of the party associated with the asset title. Possible values are: `Co-Owner`, `Lien Holder`, or `Owner`.

### `TitleId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The asset title related to the asset title party. This field is a relationship field.
-   **Relationship Name**: Title
-   **Relationship Type**: Lookup
-   **Refers To**: AssetTitle

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [AssetTitlePartyChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [AssetTitlePartyFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [AssetTitlePartyHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

