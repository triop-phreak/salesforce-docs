---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8216c0d127b360df236f7fb9854487c87f9290dc37cc31e7c55f43fece9d8ef
title: LaborUnion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-laborunion.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-laborunion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3dec69f20c01bf579aeb33f0856781f43a7e619ff6f336bb09e83829a08d4660
products:
  - Energy and Utilities
---

# LaborUnion

Represents the labor union organization that field technician is associated with. This association decides the wage classification, pay type, overtime code, supplemental compensation and wage calculation rules. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the labor union in the external system.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the labor union is active (true) or not (false)
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the labor union in the external system.

### Trade

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The trade associated with the labor union.
