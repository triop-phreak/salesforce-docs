---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24f6d0bed380170a9b3124abf4491d2ecbaf1709813c0aeaaa3c4495cc108489
title: cgc_sync__Sync_API_Log__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgc-sync-r1__sync-api-log__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-api-log__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b424d7ee11d29fa7d8e10188071cda3712fcb433c0d8e48cb3b1085ce7d9e5f
products:
  - Consumer Goods
---

# cgc_sync__Sync_API_Log__c

Stores performance information that's executed on synchronization endpoints. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the log.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner who created the log.

    A polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgc_sync__Category__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the category of Key Performace Indicators (KPIs).

### cgc_sync__Device_Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the device from which the log was created.

### cgc_sync__Endpoint_Class_Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the Apex REST endpoints implementer class name.

### cgc_sync__Input_Data_Volume__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Stores the size and volume of input data for the measured task. For example, if you want to measure a named query execution, you can enter the number of characters in the SOQL string here.

### cgc_sync__Measured_At__c

-   **Type**: dateTime
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Sort, Update
-   **Description**: Stores the date and time when the measurement was performed for the KPI.

### cgc_sync__Output_Data_Volume__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Stores the size and volume of output data for the task that's measured (if applicable). For example, if you want to measure a named query execution, you can place in this field the number of records that the result set contains.

### cgc_sync__Request_Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Unique identifier that's generated once for each API call.

### cgc_sync__SOQL_Statement__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Stores the related SOQL statement that is measured, or set as a blank string when the KPI isn’t related to any specific SOQL statement.

### cgc_sync__Subcategory__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the subcategory of the KPI.

### cgc_sync__Sync_Id__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the unique ID of the sync request.

### cgc_sync__Value__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Stores the value of the KPI.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, the version details are available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgc_sync__Sync_API_Log__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgc_sync__Sync_API_Log__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgc_sync__Sync_API_Log__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgc_sync__Sync_API_Log__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

