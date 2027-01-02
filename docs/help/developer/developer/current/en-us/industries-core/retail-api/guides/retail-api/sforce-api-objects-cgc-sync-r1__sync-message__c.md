---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f544c921120a03289a77130ebf49cbd4dd3b73dd1b96e4efb92aea461f1afa8
title: cgc_sync__Sync_Message__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgc-sync-r1__sync-message__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-message__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f54c65ab85aafeb2b17f95b5bfb71663d216c29e619eea7e0c9c7f70915d75f9
products:
  - Consumer Goods
---

# cgc_sync__Sync_Message__c

Represents the messages that are exposed to a mobile app user during the sync process. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date when the record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date when the record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### RecordTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the record type.

    This is a relationship field.

-   **Relationship Name**: RecordType
-   **Relationship Type**: Lookup
-   **Refers To**: RecordType

### cgc_sync__Category__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Category of the sync message.
-   **Possible values**:

    -   `Core sync message`
    -   `Static sync message`
    -   `Dynamic sync message`

### cgc_sync__Code__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Defines the message code.

### cgc_sync__IsCore__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Defines whether the sync message is a core system message (true) or not (false).These are the possible values:

    -   `True`
    -   `False`
-   **Default value**: `false`

### cgc_sync__MappingType__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Describes the mapping type of the sync message.These are the possible values:

    -   `CategoryBased`
    -   `CodeBased`
    -   `ObjectBased`

### cgc_sync__Nr_of_Translations__c

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Count of the translations.

    This is a calculated field.


## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, the version details are available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgc_sync__Sync_Message__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgc_sync__Sync_Message__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgc_sync__Sync_Message__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgc_sync__Sync_Message__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

