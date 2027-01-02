---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6d591af9c9f0b7988524757d37c07292aa8bf940b01f3590a11d344ee653ead
title: ServiceManagementPrivilege
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-servicemanagementprivilege.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-servicemanagementprivilege.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31795b25c80632ce45e2640518f64030a7e550a416ff9cf586e2e0e510a5d754
products:
  - Agentforce IT Service
---

# ServiceManagementPrivilege

Represents an individual service management privilege available in the system, including its type, scope, and permitted level of access. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccessLevel

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The level of service management privilege represented as an integer value with 1 being the lowest.

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The user-defined description of a service management privilege.

### FunctionType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the function type for which this record is used, such as HR Service or IT Service.
-   **Possible values**:

    -   `ITService`—IT Service
    -   `HRService`—IT Service

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The user-defined name of a service management privilege.

### PrivilegeTag

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the function type for which this record is used, such as HR Service or IT Service.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

[ServiceManagementPrivilegeShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm): Sharing is available for the object.

