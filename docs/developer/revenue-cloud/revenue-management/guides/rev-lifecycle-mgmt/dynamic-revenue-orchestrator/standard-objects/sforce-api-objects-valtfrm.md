---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5444e02f76845c46d52e71d0743ec57c8d687a86adc17ed369bc0eb115b3e4d2
title: ValTfrm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-valtfrm.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-valtfrm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef7a2a25010516468dea300c140bb22e801a416faee46f4b436520caa0640d72
products:
  - Revenue Cloud
---

# ValTfrm

Represents mappings between fields and attributes. Enrichment rules are part of a decomposition rule, and are used to propagate data to fulfillment order lines. This object is available in API version 61.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### InputDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date of value entry.

### InputDatetime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The time of value entry.

### InputNumber

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The value of input number.

### InputPicklistValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier of the input list of values.

This field is a relationship field.

-   **Relationship Name**: InputPicklistValue
-   **Refers To**: AttributePicklistValue

### InputString

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The value of input text.

### IsInputBoolean

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates if a value was entered (`true`) or not (`false`).

The default value is `false`.

### IsOutputBoolean

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates if there was an output value (`true`) or not (`false`).

The default value is `false`.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the related transformation group.

### OutputDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date of matched output.

### OutputDatetime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The time of matched output.

### OutputNumber

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The value of output number.

### OutputPicklistValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier of the output list of values.

This field is a relationship field.

-   **Relationship Name**: OutputPicklistValue
-   **Refers To**: AttributePicklistValue

### OutputString

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The value of output text.

### ValueTransformGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The identifier of the related transformation group.

This field is a relationship field.

-   **Relationship Name**: ValueTransformGroup
-   **Relationship Type**: Master-detail
-   **Refers To**: ValTfrmGrp (the master object)

