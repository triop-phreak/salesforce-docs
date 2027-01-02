---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17ba82f234ce1738568b1ed2d5ccf1d0813e5c1548e4b0beff531779c43d2259
title: cgcloud__Batch_Process_Configuration__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__batch-process-configuration__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__batch-process-configuration__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e43f4cf717fd7da8775cc2cbfc8e3e16a1a50127df6fe7ce26165b21c803ec76
products:
  - Consumer Goods
---

# cgcloud__Batch_Process_Configuration__c

Custom setting that captures the configuration of the batch process. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Sort, Update
-   **Description**: Unique identification of the record.

### SetupOwnerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the setup owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: SetupOwner
-   **Relationship Type**: Lookup
-   **Refers To**: Organization, Profile, User

### cgcloud__Apex_Class__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Batch process class that's to be executed.

### cgcloud__Batch_Size__c

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Size of the batch.

### cgcloud__Execute_Nightly_Calculation__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Configuration indicating that the TPM Calculation Chain should be initiated once per night.
-   **Default value**: `false`

### cgcloud__Friday__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Configuration flag, indicating that the Batch Process in context should run on Fridays.
-   **Default value**: `false`

### cgcloud__Job_Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the Batch Job to be executed.

### cgcloud__Last_Run__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Time at which the server for this sales org was last started.

### cgcloud__Monday__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Configuration flag, indicating that the Batch Process in context should run on Mondays.
-   **Default value**: `false`

### cgcloud__Promotion_Template__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Promotion Template filter, in case of promotion calculations only promotions of this type are calculated.

### cgcloud__Refresh_Account_Product_List__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates the mode of Account Product List.
-   **Default value**: `false`

### cgcloud__Run_Mode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Determines whether the complex pricing processes run in Delta or Full mode.

    This field is available in API version 55.0 and later.


### cgcloud__Sales_Org__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Sales Org for which this setting is defined.

### cgcloud__Saturday__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Configuration flag, indicating that the Batch Process in context should run on Saturdays.
-   **Default value**: `false`

### cgcloud__Start_Time__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Time at which the server is to be started. Restricted to full hours. It's stored in GMT+0 (UTC) in a 24-hour format.

### cgcloud__Sunday__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Configuration flag, indicating that the Batch Process in context should run on Sundays.
-   **Default value**: `false`

### cgcloud__Thursday__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Configuration flag, indicating that the Batch Process in context should run on Thursdays.
-   **Default value**: `false`

### cgcloud__Tuesday__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Configuration flag, indicating that the Batch Process in context should run on Tuesdays.
-   **Default value**: `false`

### cgcloud__Wednesday__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Configuration flag, indicating that the Batch Process in context should run on Wednesdays.
-   **Default value**: `false`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Batch_Process_Configuration__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Batch_Process_Configuration__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Batch_Process_Configuration__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Batch_Process_Configuration__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Batch_Process_Configuration__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

