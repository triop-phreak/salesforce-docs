---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46af59447e9c9faac8882758900d2bb3105069a19e4c8f6fb2385c81617418e7
title: ConfigurationItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-configurationitem.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-configurationitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2b0fee28f39670c8022378099c8ea69ae6430e3f288ab2821880e95d7ab48d2
products:
  - Agentforce IT Service
---

# ConfigurationItem

Represents a record in the core Salesforce system that refers to a configuration item record stored in an external system. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The asset related to a configuration item. This field is a relationship field.
-   **Relationship Name**: Asset
-   **Refers To**: Asset

### ConfigurationItem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The reference to an external configuration item stored in an external system.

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
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this object. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

