---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81f4902bf3c4cede0beffcd39a2ed06af936b7b6d5042209e4b81d90665d4cd6
title: PayGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-paygroup.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-paygroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 547db6f228a48623ec5abff5c23c8456095dbcd646569c4650d2fa4dccf55f1a
products:
  - Energy and Utilities
---

# PayGroup

Represents a set of employees who share the same payroll schedule and rules. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsDefault

-   **Type**: boolean
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Indicates whether the assigned pay group is assigned by default or assigned manually.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the pay group of the employees.

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the pay group.

