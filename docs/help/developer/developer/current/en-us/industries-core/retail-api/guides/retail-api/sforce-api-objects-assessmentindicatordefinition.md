---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65abfdc212f99cef4da931e03292c1a19dc25861b0ed1d441bc47aee6e188c19
title: AssessmentIndicatorDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-assessmentindicatordefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-assessmentindicatordefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a62430161498ded501a8d5dc5297417e8fa684cfb29c8e582e0112216dea460
products:
  - Consumer Goods
---

# AssessmentIndicatorDefinition

Define parameters that act as markers of compliance for retail tasks to compare target and actual values. This object is available in API version 47.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### DataType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
-   **Description**: Type of data the assessment Indicator definition can hold.
-   **Default value**: `Number`
-   **Possible values**:

    -   `Boolean`
    -   `DateTime`
    -   `Decimal`
    -   `Number`
    -   `Percentage`
    -   `String`
    -   `Picklist`
    -   `Multi-Select Picklist`

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Description of the assessment indicator definition.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the assessment indicator definition that indicates the parameter to audit. Values can include: Inventory, Facings, Competitor Facings, Share of Shelf.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the assessment Indicator definition record owner.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

-   **[AssessmentIndicatorDefinitionHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the object.
-   **[AssessmentIndicatorDefinitionOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[AssessmentIndicatorDefinitionShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

