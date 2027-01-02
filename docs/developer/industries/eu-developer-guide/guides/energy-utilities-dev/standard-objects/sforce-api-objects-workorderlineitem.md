---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d9e20b1473f81481f3af25aef8300a74479b2d84b3afd823b8f445ea7dc2e69
title: WorkOrderLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-workorderlineitem.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-workorderlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dca7c6f08a9361df3aeec12be8e0df113bc3c9c2348e71a938728173a9627633
products:
  - Energy and Utilities
---

# WorkOrderLineItem

Represents a subtask on a work order in field service. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CostCenterId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The cost center associated with the work order line item. This field is a relationship field.
-   **Relationship Name**: CostCenter
-   **Refers To**: CostCenter

### JobExpenseTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The job expense type associated with the work order line item. This field is a relationship field.
-   **Relationship Name**: JobExpenseType
-   **Refers To**: JobExpenseType
