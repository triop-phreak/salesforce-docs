---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 112f5ecaf7eeb703883e52d2523c425cd4211800b593d5e540a894e63611ed24
title: ServiceOutage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-serviceoutage.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-serviceoutage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea3a6438a876bd930083488fbe5c3855198867ea8a0670d579a84d0ca42964d8
products:
  - Energy and Utilities
---

# ServiceOutage

Represents a collection of locations that are not receiving utility services, such as electric, gas, fiber, or water, at the same time. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActualRestorationTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual time when the service is restored.

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the outage.

### EstimatedRestorationTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The estimated time when the service is expected to be restored.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the outage.

### ReasonSummary

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The summary of the reason for the service disruption.

### ServiceType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of service disrupted by the outage.
-   **Possible values**:

    -   `Electricity`
    -   `Gas`
    -   `Water`

### StartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The time and date when the outage started in a cluster of service points.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the outage, such as Active or Resolved.
-   **Possible values**:

    -   `Active`
    -   `Resolved`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of outage, such as Planned, Predicted, or Unplanned.
-   **Possible values**:

    -   `Planned`
    -   `Predicted`
    -   `Unplanned`
