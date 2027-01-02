---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 318a4704d8d84e8f1456f535f96cfe71433d90f1b09112696ed3c1319f0dc14d
title: cgcloud__Segmentation_Rule_Def__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__segmentation-rule-def__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__segmentation-rule-def__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b54c748de006567c046f44eb9510191797a9c5c836b6b59e7f6adb8b9045a88
products:
  - Consumer Goods
---

# cgcloud__Segmentation_Rule_Def__c

Contains the available queries and its attributes to create segmentation rules. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique identifier.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgcloud__Description__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Stores the description for the segmentation rule definition.

### cgcloud__Sales_Org__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the sales org to which the segmentation rule definition belongs.
-   **Possible values**:

    -   `0000`
    -   `0001`
    -   `0002`
    -   `0003`

### cgcloud__Segmentation_Query__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: SOQL statement with bindings for segmentation rule definition columns.

### cgcloud__State__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Indicates the current status of the segmentation rule definition.
-   **Default value**: `Initial`
-   **Possible values**:

    -   `Initial`
    -   `Released`

### cgcloud__Target__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Defines the type of the source programmatic language.
-   **Possible values**:

    -   `SOQL`

### cgcloud__Use_Account_Hierarchy__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Defines whether the account hierarchy is used.
-   **Default value**: `false`

### cgcloud__Use_Org_Unit_Hierarchy__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Defines whether the org unit hierarchy is used.
-   **Default value**: `false`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Segmentation_Rule_Def__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Segmentation_Rule_Def__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Segmentation_Rule_Def__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Segmentation_Rule_Def__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Segmentation_Rule_Def__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

