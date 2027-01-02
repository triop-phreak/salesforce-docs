---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6f0524bbe04241c1f8e48ae4f3bfd4b414f877837a156893d335302cb90f150
title: cgcloud__BO_API_Step_Input_Structure__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__bo-api-step-input-structure__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__bo-api-step-input-structure__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64da8db16bca6ba24ba4d6e31451455ac1f1c5249d3da8868d54b7b9eea35e20
products:
  - Consumer Goods
---

# cgcloud__BO_API_Step_Input_Structure__c

This table stores the input structure configuration that the business object API workflow step expects. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of this record.

### RecordTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: RecordType of the Business Object API Step Input Structure.

    This is a relationship field.

-   **Relationship Name**: RecordType
-   **Relationship Type**: Lookup
-   **Refers To**: RecordType

### cgcloud__BO_API_Workflow_Step__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the business object API workflow step.

    This is a relationship field.

-   **Relationship Name**: cgcloud__BO_API_Workflow_Step__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__BO_API_Workflow_Step__c (Master object)

### cgcloud__Description__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Stores the purpose of the mapped data.

### cgcloud__Maps_To__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Used for the mapValues rule. Defines the field in the output in which the value is to be mapped. You can specify a list of fields by separating them with commas. Use the \<\<NS\>\> token to replace it with the required namespace.

### cgcloud__Maximum_Items__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Defines the maximum number of items. Shown for RecordType Array.

### cgcloud__Maximum_Length__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Defines the maximum length of the String. Shown for RecordType String.

### cgcloud__Maximum__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Defines the maximum value of the Number. Shown for RecordType Number.

### cgcloud__Minimum_Items__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Defines the minimum number of items. Shown for RecordType Array.

### cgcloud__Minimum_Length__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Defines the minimum length of the String. Shown for RecordType String.

### cgcloud__Minimum__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Defines the minimum value of the Number. Shown for RecordType Number.

### cgcloud__Path__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Defines the path of the Input .json file in which the attribute is available.

### cgcloud__Pattern__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Defines the pattern that the String must match. The input must compile to a APEX RegExp. APEX uses the Java RegExp engine. Shown for RecordType String.

### cgcloud__Required__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Determines whether the property is required.
-   **Default value**: `true`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__BO_API_Step_Input_Structure__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__BO_API_Step_Input_Structure__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__BO_API_Step_Input_Structure__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__BO_API_Step_Input_Structure__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__BO_API_Step_Input_Structure__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

