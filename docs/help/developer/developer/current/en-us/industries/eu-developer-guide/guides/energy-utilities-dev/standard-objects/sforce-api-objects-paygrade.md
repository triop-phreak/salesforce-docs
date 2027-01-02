---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ba713a44916f333ebc71d1370ca864fccca0927e55e9ca16692beeea5bd22e7
title: PayGrade
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-paygrade.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-paygrade.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9134ac1cce3d77dbc5099a8a24e2be791a970f8f6e2362259552e25cb8cbc46
products:
  - Energy and Utilities
---

# PayGrade

Represents a range of positions that require sufficiently similar responsibilities and competencies, and are associated with a common pay band. This object is available in API version 62.0 and later.

The standard fields are documented in the [PayGrade](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_paygrade.htm) object reference.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LaborUnionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The labor union associated with the pay grade. This field is a relationship field.
-   **Relationship Name**: LaborUnion
-   **Refers To**: LaborUnion

