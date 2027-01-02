---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82f0037221f8e5685cfeb71c13e3dea9092ce91b2dd12228723b34a610c272d9
title: ResourceCallOut
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-resourcecallout.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-resourcecallout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc13040e72fc262bf81ddf2279828e402bc8124d17913b21b7a0e9568a56e5d5
products:
  - Energy and Utilities
---

# ResourceCallOut

Each row represents a dispatcher-initiated resource call out session linked to a work order or service appointment, used to mobilize service resources for emergencies, outages, incidents, or pre-planned work. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the resource call out.

### DispatcherComment

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The notes sent to technicians from the dispatcher.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the resource call out.

### ServiceAppointmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the service appointment associated with the resource call out. This field is a relationship field.
-   **Relationship Name**: ServiceAppointment
-   **Refers To**: ServiceAppointment

