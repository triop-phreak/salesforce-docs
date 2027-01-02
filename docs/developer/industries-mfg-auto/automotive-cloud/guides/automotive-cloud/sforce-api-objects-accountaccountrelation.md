---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae20474f98f606650805615b1823f8d660a524b26bf869c61e8ab50550a16160
title: AccountAccountRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-accountaccountrelation.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-accountaccountrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20187b86de2a21255dad147c0052abff86b5cf91580ca2a2ab5a285d2421761f
products:
  - Automotive
---

# AccountAccountRelation

Represents a relationship between accounts, such as a relationship between a dealer account and a household account. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Automotive and Group Membership must be enabled.

## Fields

### `AccountId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the account associated with this account account relationship. This field is a relationship field.
-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### `EndDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the relationship ends.

### `HierarchyType`

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the hierarchy between accounts that are related. Possible values are: The default value is `Parent`. `Child`, `Parent`, or `Peer`.

### `IsActive`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the account is actively involved with the related account (true) or not (false). The default value is `false`.

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view.

### `Name`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the account account relationship.

### `OwnerId`

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this object. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### `PartyRoleRelationId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The relationship between two accounts. This field is a relationship field.
-   **Relationship Name**: PartyRoleRelation
-   **Relationship Type**: Lookup
-   **Refers To**: PartyRoleRelation

### `RelatedAccountId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The related account in the relationship. This field is a relationship field.
-   **Relationship Name**: RelatedAccount
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### `RelatedInverseRecordId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The record that specifies the inverse relationship between the accounts. This field is a relationship field.
-   **Relationship Name**: RelatedInverseRecord
-   **Relationship Type**: Lookup
-   **Refers To**: AccountAccountRelation

### `StartDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the relationship starts.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [AccountAccountRelationChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [AccountAccountRelationFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [AccountAccountRelationHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.
-   [AccountAccountRelationOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm): Sharing rules are available for the object.
-   [AccountAccountRelationShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm): Sharing is available for the object.

