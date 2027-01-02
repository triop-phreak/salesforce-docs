---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82c7818cb0e97bef4f3e987f7a26f1d0faf8cf5c25f52a74d2703a5a97b5129e
title: ProductRqmtSpecVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-productrqmtspecversion.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productrqmtspecversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 789562d3d4a63fe4d62616d4c2ce6a597cec326f890ade5643601ad2649be272
products:
  - Manufacturing
---

# ProductRqmtSpecVersion

Represents a specific, numbered snapshot of a Requirement Specification at a particular time, outlining the purpose, scope, constraints, and validation methods. This object is available in API version 65.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### ProductRqmtSpec

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The parent requirement specification that this version belongs to.

### Version

-   **Type**: Int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The version number of a specific requirement specification.

### Purpose

-   **Type**: text
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The key business reason behind the requirement request.

### IntendedUse

-   **Type**: text
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The business or functional goals the product is expected to fulfill.

### Scope

-   **Type**: text
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The defined boundaries, objectives, and context of the requirement or project.

### Assumptions

-   **Type**: text
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The conditions assumed to be true during the design or planning phase.

### Constraints

-   **Type**: text
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The limitations such as time, cost, regulatory, or technical constraints that apply.

### VerificationMethod

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The method used to validate that the requirement has been met

### RefProduct

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The standard product used as a reference or benchmark.

### RefProductCategory

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The product category of the referenced product.

### EffectiveDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from which this requirement specification is considered valid.

### ExpiryDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The date after which this requirement specification is considered obsolete or expired.

### ContentDocument

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The documents attached to support or provide context for the requirement.

### AdditionalInfo

-   **Type**: text
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Any extra details, notes, or instructions for this specific version.

