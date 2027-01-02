---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06144d748e3cc196d16243ef8de539255acd773a3c9985e2079c25f3565a2750
title: WorkOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-workorder.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-workorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91d5918391ba80eb2ba2ce3e5d2685dd41004bf9dbe917281ccff5f8ddf7c007
products:
  - Energy and Utilities
---

# WorkOrder

Represents field service work to be performed for a customer. This object is available in API version 62.0 and later.

The standard fields are documented in the [WorkOrder](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workorder.htm) object reference.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CostCenterId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The cost center associated with the work type. This field is a relationship field.
-   **Relationship Name**: CostCenter
-   **Refers To**: CostCenter

### JobExpenseTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The job expense type associated with the work type. This field is a relationship field.
-   **Relationship Name**: JobExpenseType
-   **Refers To**: JobExpenseType

