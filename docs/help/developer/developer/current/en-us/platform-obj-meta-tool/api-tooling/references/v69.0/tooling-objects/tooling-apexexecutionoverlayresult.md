---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1496a0b5f5d374106019057658723860e8942240580a540ff1921e973deb2d0e
title: ApexExecutionOverlayResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-apexexecutionoverlayresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexexecutionoverlayresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3dc7e8f8befa0f6d91eee7a329878f3524474e00c527640018abec6807f20cfe
products:
  - Salesforce Platform
---
# ApexExecutionOverlayResult

Represents the result from the Apex code snippet or SOQL query defined in the associated ApexExecutionOverlayAction, and the resulting heap dump if one was returned.

## Version

Introduced in API version 28.0.

## Supported SOAP API Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `Query`

## Fields

### ActionScript

- **Type:** textarea
- **Required:** No
- **Properties:** Nillable
- **Description:** The Apex code or SOQL query that was run.

### ActionScriptType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates whether the `ActionScript` is written in Apex or SOQL.
- **Possible values:**
  - **None** — None
  - **Apex** — Apex
  - **SOQL** — SOQL

### ApexResult

- **Type:** complexvalue
- **Required:** No
- **Properties:** Nillable
- **Description:** A complex type that represents the result of Apex code executed as part of an ApexExecutionOverlayAction, returned in an ApexExecutionOverlayResult.

### ClassName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### ExpirationDate

- **Type:** datetime
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** The expiration date of the overlay action.

### HeapDump

- **Type:** complexvalue
- **Required:** No
- **Properties:** Nillable
- **Description:** A complex type that represents a heap dump in an ApexExecutionOverlayResult object. You can only have a single row when using HeapDump in SOQL. To select only one row, you can use a LIMIT=1 clause in your SOQL query, or you can list multiple rows for the user and have them select the row to inspect.

### IsDumpingHeap

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether a heap dump was generated (`true`) or not (`false`).
- **Default value:** false

### Iteration

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of times the specified line should execute before the heap dump is generated. This field is required.

### Line

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The line number of the checkpoint.

### Namespace

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### OverlayResultLength

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### RequestedById

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Relationship name:** RequestedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-user.html)

### SOQLResult

- **Type:** complexvalue
- **Required:** No
- **Properties:** Nillable
- **Description:** A complex type that represents the result of a SOQL query in an ApexExecutionOverlayResult object.

### UserId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The user who executed the action.
- **Relationship name:** User
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-user.html), SelfServiceUser

## Usage

When you are troubleshooting a runtime issue, you often want to find out more about the state of a variable or the state of the database, or create a specific condition to test your code. Use [ApexExecutionOverlayAction](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexexecutionoverlayaction.md) to overlay a diagnostic output on an Apex class or trigger without compromising production code, and use ApexExecutionOverlayResult to navigate the results.

