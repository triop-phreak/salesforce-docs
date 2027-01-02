---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 399645fdf2cac073d775f999f40ff20cd6d50e3f6ce1db0f0f1fccbf38978303
title: cgcloud__RTR_Report_Configuration__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__rtr-report-configuration__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__rtr-report-configuration__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19d8427b63a5f9480c032754a1442db120f74300a087945073dd70e81ca824dd
products:
  - Consumer Goods
---

# cgcloud__RTR_Report_Configuration__c

This object contains Real Time Report (RTR) Configurations. One record defines the data that's to be loaded for a report and what or how it gets shown in a declarative manner. This object is available in API version 54.0 and later.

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

### cgcloud__Internal_Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Unique key for the configuration of the report: concatenation of the report name, usage, and sales org. This object ensures that no duplicate reports or configurations exist on the same Sales org.

### cgcloud__Usage__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Type of report or type of configuration.
-   **Default value**: `reportmeta`
-   **Possible values**:

    -   `intaccountdim`—Integration Account Dimension
    -   `integrationmeta`—Integration Metadata
    -   `intproductdim`—Integration Product Dimension
    -   `intpromotiondim`—Integration Promotion Dimension
    -   `inttacticdim`—Integration Tactic Dimension
    -   `paymentdim`—Report Payment Dimension
    -   `productdim`—Report Product Dimension
    -   `promotiondim`—Report Promotion Dimension
    -   `reportmeta`—Report Metadata
    -   `tacticdim`—Report Tactic Dimension
    -   `tacticprodcondattrmeta`—Report Tactic Product Condition Attribute Metadata

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__RTR_Report_Configuration__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__RTR_Report_Configuration__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__RTR_Report_Configuration__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__RTR_Report_Configuration__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__RTR_Report_Configuration__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

