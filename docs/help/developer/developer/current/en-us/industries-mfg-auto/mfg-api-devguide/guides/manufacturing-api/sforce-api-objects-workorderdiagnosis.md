---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: edc353ae4188c85280b1503685cf6d55a2f13676d0a680266a0814369550e920
title: WorkOrderDiagnosis
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-workorderdiagnosis.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-workorderdiagnosis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b75095f50acf415b0b51f7f138bfee6d9006b31c5a31456bc81de61bc6dfa4f9
products:
  - Manufacturing
---

# WorkOrderDiagnosis

Represents the diagnosis details of the Work Order that the user records during depot repair.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### WorkOrder

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The work order associated with the diagnosis.

### WorkOrderLineItem

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The work order line item associated with the diagnosis.

### FaultCode

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The fault code associated with the asset or product.

### CausalPart

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The part of the asset or product causing the fault.

### Diagnosis

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The details of the fault or issue that's being diagnosed.

### Solution

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The details about the solution to fix the fault.

