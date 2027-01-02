---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b38d9464589ab3bcf6de0ef1dc4f48f653e54a4a9d08d1dcea57ab099d7be7c1
title: ServiceOutageIncident
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-serviceoutageincident.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-serviceoutageincident.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 066f6d6fcb94e22f4115369d4bec900ae8f11a977dfb6ed8d20f64f1408bb65c
products:
  - Energy and Utilities
---

# ServiceOutageIncident

Represents the association (junction) between incidents, such as customer-reported issues or sensor alerts, and confirmed grid-level downtime events (outages). This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IncidentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The incident that caused the outage. This field is a relationship field.
-   **Relationship Name**: Incident
-   **Refers To**: Incident

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the service outage incident.

### OutageId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The outage that impacts a cluster of service points. This field is a relationship field.
-   **Relationship Name**: Outage
-   **Relationship Type**: Master-detail
-   **Refers To**: ServiceOutage (the master object)
