---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 408141d66d479d9ee79f655bb106074fb13af42fee65339eafab9f0f5e79e467
title: PartyRoleRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-partyrolerelation.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-partyrolerelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfaa08939d96d7ee0d623feb5c660a88fa5aa163470a38707f84c9fa4805583e
products:
  - Automotive
---

# PartyRoleRelation

Represents information about the type of relationship between the participants in a group or household. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Automotive and Group Membership must be enabled.

## Fields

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the party role relationship.

### `OwnerId`

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this object. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### `RelatedInverseRecordId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The record that specifies the inverse relationship between the roles. This field is a relationship field.
-   **Relationship Name**: RelatedInverseRecord
-   **Relationship Type**: Lookup
-   **Refers To**: PartyRoleRelation

### `RelatedRoleName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The role that's related to another role in the relationship.

### `RelationshipObjectName`

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The object that's associated with the relationship. Possible values are: The default value is `Account_Account_Relationship`.

-   `Account_Account_Relationship`—Account Account Relationship
-   `Contact_Contact_Relationship`—Contact Contact Relationship

### `RoleName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the role in the relationship.

### `ShouldCreaInversRoleAuto`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether a role record should be created automatically for the relationship (true) or not (false). The default value is `false`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [PartyRoleRelationChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [PartyRoleRelationFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [PartyRoleRelationHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.
-   [PartyRoleRelationOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm): Sharing rules are available for the object.
-   [PartyRoleRelationShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm): Sharing is available for the object.

