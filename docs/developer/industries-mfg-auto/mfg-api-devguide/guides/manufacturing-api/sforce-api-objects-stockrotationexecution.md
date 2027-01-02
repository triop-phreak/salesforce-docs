---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d757787a694e2115f8d235bc5d48fe774e74be2176791aad3419a3064282d929
title: StockRotationExecution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-stockrotationexecution.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-stockrotationexecution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a86ee5cbf2b25b8b9cef8b04137b240ab745e21dd715d9a166eb0de29de6d56
products:
  - Manufacturing
---

# StockRotationExecution

Represents a stock rotation rebate activity, recording affected inventory and partner information for rebate claim processing. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Account

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Specifies the partner account participating in the stock rotation execution.

### EligibleAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Specifies the total amount the partner is eligible to claim under the stock rotation program.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Specifies the end date of the stock rotation execution.

### ExecutionReferenceNumber

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The reference number associated with the stock rotation execution process, such as a data processing engine definition.

### ProgramReference

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Specifies the reference object associated with the stock rotation execution.

### RebateProgram

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Specifies the rebate program associated with the stock rotation program.

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Specifies the start date of the stock rotation execution.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Indicates the current status of the stock rotation execution. Possible values: New, In-Progress, Completed, Closed, Canceled.

### TotalCalculatedAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Specifies the total calculated amount for the partner under the stock rotation program.

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Identifies the business process this execution record is used for (e.g., Stock Rotation Rebate, Rebate).

