---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4da4e4f2b8d61ff53ec5c3128a3ed17b40d2ff478696ee1fb2f872d9802fde36
title: ApplicationRecordTypeConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/tooling-api-objects-applicationrecordtypeconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/tooling-api-objects-applicationrecordtypeconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c86475dd33e41ce2982a7d30dffe1f27de3e7d66ad7ddd339430bdaf96dd927
products:
  - Public Sector
---

# ApplicationRecordTypeConfig

Configuration that maps object record types to an application. This object is available in API version 50.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ApplicationUsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Count of application records used.
-   **Possible values**:

    -   Benefit Assistance
    -   Composable Case Management
    -   Education Cloud
    -   Grantmaking
    -   Health Cloud
    -   Others
    -   Public Sector Application Forms

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The developer name for ApplicationRecordTypeConfig.

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The language of the account record type configuration.

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Name of the application record type configuration.

### ObjectName

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Objects used by Licensing and Permitting Management and Emergency Response Management.
-   **Possible values**:

    -   Business License Application
    -   Individual Application

### RecordTypeName

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of RecordType that was created for Individual Application.
