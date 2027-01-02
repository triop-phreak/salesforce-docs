---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62870132be76358d3b47a5f25b6ab915454ba751ff1ade98fc23152202b35636
title: ResourceAbsence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-resourceabsence.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-resourceabsence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5349ce6b6c81aacb6b818737958a268d1c86557df4ada74a34a35df7e22d9679
products:
  - Energy and Utilities
---

# ResourceAbsence

Fields associated with a time period in which a service resource is unavailable to work in Field Service. This object is available in API version 64.0 and later.

The standard fields are documented in the [ResourceAbsence](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_resourceabsence.htm) object reference.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### ApprovalStatus

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the approval status of the absense request made by the service resource.
-   **Default value**: `Submitted`
-   **Possible values**:

    -   `Approved`
    -   `Cancelled`
    -   `Rejected`
    -   `Submitted`

