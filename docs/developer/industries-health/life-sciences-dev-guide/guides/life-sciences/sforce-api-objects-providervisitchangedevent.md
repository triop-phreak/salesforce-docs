---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81d7a9b13b584241685dcaf707b3391a2851c5c77f1ebc7703a309cffecb6cc7
title: ProviderVisitChangedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-providervisitchangedevent.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-providervisitchangedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6e7d7aee0d6833b4be4523e40f2386dffe61bb2c6a1ff122ebf8d1cce3477a9
products:
  - Life Sciences
---

# ProviderVisitChangedEvent

Represents an event for a data manipulation operation performed on a provider visit record. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### OperationType

-   **Type**: picklist
-   **Properties**: Create, Nillable, Restricted picklist
-   **Description**: Specifies the type of the data manipulation operation.
-   **Possible values**:

    -   `Delete`
    -   `Insert`
    -   `Update`
    -   `Upsert`

### SourceType

-   **Type**: picklist
-   **Properties**: Create, Nillable, Restricted picklist
-   **Description**: Specifies the source type of the event.
-   **Possible values**:

    -   `Mobile`
    -   `Web`

### UserIdentifier

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: The user ID of the Provider Visit record owner. It indicates the user who either created or last updated the visit.

### VisitId

-   **Type**: reference
-   **Properties**: Create, Nillable
-   **Description**: The ID of the Provider Visit record that triggered the event. It links the event to a specific visit.

    This field is a relationship field.

-   **Relationship Name**: Visit
-   **Refers To**: Visit

