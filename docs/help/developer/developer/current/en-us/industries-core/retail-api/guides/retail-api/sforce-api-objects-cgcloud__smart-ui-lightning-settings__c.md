---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a33c844d8818b725a3ef4d27b45cd1bdeefe96c6b64a816e42be86e39d265ee
title: cgcloud__Smart_UI_Lightning_Settings__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__smart-ui-lightning-settings__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__smart-ui-lightning-settings__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1e203906baa961844f93709b47885df7506641fd5cf084811d891e8e753e1af
products:
  - Consumer Goods
---

# cgcloud__Smart_UI_Lightning_Settings__c

Internal Object contains Smart UI configurations. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique identification of the record.

### SetupOwnerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the setup owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: SetupOwner
-   **Relationship Type**: Lookup
-   **Refers To**: Organization, Profile, User

### cgcloud__Custom_Remote_Actions_Mapping_Class__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Class mapping UI actions to Apex classes that execute the action on the platform.

### cgcloud__JSON_Static_Resource_Name__c

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The date when a user last did something related to the record.

### cgcloud__Static_Metadata_Static_Resource__c

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Static resource from which to retrieve the static metadata.

### cgcloud__Use_Static_Metadata__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Enables or disables the usage of pre-generated metadata for SmartUI.
-   **Default value**: `false`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Smart_UI_Lightning_Settings__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Smart_UI_Lightning_Settings__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Smart_UI_Lightning_Settings__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Smart_UI_Lightning_Settings__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Smart_UI_Lightning_Settings__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

