---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f5f284a13746ea2a90d5b87a15497d5a60a9eed299bc5eb392e556d47ce2f11
title: worktype
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-worktype.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-worktype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14f5d3f0f7ae2dc93f32902bd29a627ca7f4eea673131fb9f228708150a586aa
products:
  - Energy and Utilities
---

# worktype

Represents a type of work to be performed in Field Service and Lightning Scheduler. Work types are templates that can be applied to work order or work order line items. This object is available in API version 62.0 and later.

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
-   **Description**: The job expense type associated with the work type.. This field is a relationship field.
-   **Relationship Name**: JobExpenseType
-   **Refers To**: JobExpenseType
