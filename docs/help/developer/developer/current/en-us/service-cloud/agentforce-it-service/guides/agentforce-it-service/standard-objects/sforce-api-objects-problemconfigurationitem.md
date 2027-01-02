---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8076ea028aaec40437a9279eaa6a90a51ca9eb1f7f117ebaff920df2c0df0df
title: ProblemConfigurationItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-problemconfigurationitem.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-problemconfigurationitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a7526e4ce891eb0afb5b27d4ae6be0c3f6dc987bf041fa22a98920a2449691c
products:
  - Agentforce IT Service
---

# ProblemConfigurationItem

Represents the relationship between a problem and a configuration item reference. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ConfigurationItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The configuration item that represents the external configuration item record that's related to a problem. This field is a relationship field.
-   **Relationship Name**: ConfigurationItem
-   **Refers To**: ConfigurationItem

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
-   **Description**: The name of the record.

### ProblemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The problem with which a configuration item is related. This field is a relationship field.
-   **Relationship Name**: Problem
-   **Relationship Type**: Master-detail
-   **Refers To**: Problem (the master object)

### RelationshipType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies the type of relationship between a configuration item and the problem. Values are `Affected` or `Impacted`.

