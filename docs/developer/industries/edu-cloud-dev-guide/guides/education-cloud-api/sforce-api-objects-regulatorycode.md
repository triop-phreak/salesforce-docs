---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16485476d35ec30a35bcd75e11b0ee86ce7568ecbb168960560a5bc2800309a3
title: RegulatoryCode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-regulatorycode.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-regulatorycode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd0f5502924385722da1ba975c6481c67a483af37b4964d73d74f350a60854dc
products:
  - Education
---

# RegulatoryCode

Represents the regulation code enforced by the regulatory body. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CanResolveAutomatically

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the regulatory code can be automatically resolved (true) or not (false).
-   **Default value**: `false`

### Subtype

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the subtype of the regulatory code.
    Possible values are:
    - Payment Overdue
    - Payment Plan Skipped

For more information, see [RegulatoryCode in the Public Sector Solutions developer guide](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_regulatorycode.htm).

