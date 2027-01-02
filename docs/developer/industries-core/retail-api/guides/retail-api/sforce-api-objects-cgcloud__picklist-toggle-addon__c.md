---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7a7a7e77985553a0826887a9d1cda910b1b4b9b05988f75221c388b62debbf8
title: cgcloud__Picklist_Toggle_Addon__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__picklist-toggle-addon__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__picklist-toggle-addon__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ee17faabee633183c434d1eab3baafdbbd0f4c2cdced7cca7c3ebeb735d9f1f
products:
  - Consumer Goods
---

# cgcloud__Picklist_Toggle_Addon__c

This is a non-data object. It's purely used to define different picklists, which are retail mobile only or that don't have any real corresponding field in the RCG back end. These picklists are then mapped with the Picklist-Toggle-Mapping concepts in Sync Package. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique identification of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgcloud__Dom_Ast_Presence__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Representation of the DomAstPresence domain.
-   **Default value**: `0`
-   **Possible values**:

    -   `0`
    -   `1`
    -   `2`
    -   `3`

### cgcloud__Dom_Pay_Ctt_Tactic_Status__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Representation of the DomPayCttTacticStatus domain.
-   **Possible values**:

    -   `Approved`
    -   `FullRejection`

### cgcloud__Dom_Prd_Meta_Type__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Representation of the DomPrdMetaType domain.
-   **Possible values**:

    -   `Category`
    -   `GenericCategory`
    -   `PrdGroup`
    -   `Product`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Picklist_Toggle_Addon__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Picklist_Toggle_Addon__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Picklist_Toggle_Addon__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Picklist_Toggle_Addon__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Picklist_Toggle_Addon__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

