---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a01212e01756f8b5492c8632e06ff61fb5b9a8e452cdff0b0ef6a2f8a4f6a0a
title: ServiceOutageServicePoint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-serviceoutageservicepoint.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-serviceoutageservicepoint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca33530a98a2e2b3fb342a43b1d757be6f7dc23f9f92a7ea5f0a6cac7f535957
products:
  - Energy and Utilities
---

# ServiceOutageServicePoint

Represents the link between a service outage and an affected service point, such as a meter or delivery node. This junction object keeps a historical record of every interruption a service point experiences over its lifecycle. A service point is typically linked to only one active outage at a time. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the service outage service point.

### ResolutionDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the outage is resolved for the service point.

### ServiceOutageId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The outage associated with the service point. This field is a relationship field.
-   **Relationship Name**: ServiceOutage
-   **Relationship Type**: Master-detail
-   **Refers To**: ServiceOutage (the master object)

### ServicePointId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The service point impated by the outage. This field is a relationship field.
-   **Relationship Name**: ServicePoint
-   **Refers To**: ServicePoint

### StartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the outage starts for the service point.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the connectivity status of the service point.
-   **Possible values**:

    -   `Active`
    -   `Resolved`
