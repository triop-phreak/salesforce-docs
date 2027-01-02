---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09af0fbe23c3f47b91a322f6dffe8fd298203c8370f8638cc9843337fe74c7e2
title: ProductRqmtSpecItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-productrqmtspecitem.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productrqmtspecitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc0e78b4f9dc935279a36978b09ce1d2b75eb9a80901792ef8e6ccfbffe6831e
products:
  - Manufacturing
---

# ProductRqmtSpecItem

Represents a specific and measurable requirement within a requirement specification for a requested product. Defines what must be delivered and how to verify its fulfilment. This object is available in API version 65.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### ProductRqmtSpecVersion

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The parent requirement specification that this item belongs to.

### Category

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The type of requirement, such as functional, performance, or safety.

### Statement

-   **Type**: text
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The clear, detailed, and testable statement describing the requirement.

### AcceptanceCriteria

-   **Type**: text
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The measurable conditions that must be met for the requirement to be considered fulfilled.

### TargetValue

-   **Type**: text
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The specific, desired value or outcome expected for this requirement.

### Tolerance

-   **Type**: text
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The acceptable deviation range from the target value.v

### UnitOfMeasure

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The unit in which the target value and tolerance are measured.

### VerificationMethod

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The specific method used to validate that the requirement is met.

### RiskLevel

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The level of risk associated with not meeting this requirement.

### AdditionalInfo

-   **Type**: text
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The extra notes, context, or guidance relevant to this requirement item.

