---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60f6ca70e7387a3c967324fa211b3140866f418d4011de41878df15ec50a6df5
title: OvertimeType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-overtimetype.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-overtimetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c52339acaac1cd52502c19517c1106b739207039996de83493133f7989cd19b6
products:
  - Energy and Utilities
---

# OvertimeType

Represents the overtime type code used to categorize overtime labor costs in the Enterprise Resource Planning system. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the overtime type in the external system.

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier assigned to the overtime type by an external data source.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the overtime type is active.
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the overtime type in the external system.
