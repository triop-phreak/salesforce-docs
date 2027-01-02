---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 121e62652eb459fba9d69798fcc08fa72d334f51fc24f19ca1418cafb820a3c4
title: cgcloud__Job_DL_Template_Def_Template__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__job-dl-template-def-template__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__job-dl-template-def-template__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05d4caef391ff416870a8cdc420fa3929806a50152eecec677b0c6ea2b470640
products:
  - Consumer Goods
---

# cgcloud__Job_DL_Template_Def_Template__c

Stores the list of job definition templates in the Job definition list template. When creating a job definition list based on this template, the assigned job definition templates are used to preset job definitions. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identification of the record.

### cgcloud__Active__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the template is active.
-   **Default value**: `true`

### cgcloud__Composite_Key__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Contains concatenation of the related records' Job definition List Template and Job Definition Template. The field is set by workflow. This prevents a Job Definition Template from being added twice to a Job Definition List.

### cgcloud__Job_Definition_List_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the activity template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Job_Definition_List_Template__r
-   **Relationship Type**: Master-detail
-   **Refers To**: cgcloud__Job_Definition_List_Template__c (the master object)

### cgcloud__Job_Definition_Template__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Reference to the job definition template.

    This is a relationship field.

-   **Relationship Name**: cgcloud__Job_Definition_Template__r
-   **Relationship Type**: Lookup
-   **Refers To**: cgcloud__Job_Definition_Template__c

### cgcloud__Record_Link__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Replaces Name by Hyperlink View.

    This is a calculated field.

-   **Formula**:

    
    ```nolang
    HYPERLINK("/" &Id, $Label.cgcloud__record_link, "_top")
    ```


## Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__Job_DL_Template_Def_Template__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__Job_DL_Template_Def_Template__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__Job_DL_Template_Def_Template__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__Job_DL_Template_Def_Template__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__Job_DL_Template_Def_Template__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

