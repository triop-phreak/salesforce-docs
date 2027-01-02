---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2c274656edfc4569e9e5a55bf7b7e9616b0494ee4e0f5ca0b64490401d795b6
title: ChangeRequestCnfgItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-changerequestcnfgitem.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-changerequestcnfgitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27b25abaadf022ac571d743d7fdb5f8f21c2fdb283b14a6535b431a63bc22988
products:
  - Agentforce IT Service
---

# ChangeRequestCnfgItem

Represents the relationship between a change request and a configuration item reference. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ChangeRequestId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The change request with which a configuration item is related. This field is a relationship field.
-   **Relationship Name**: ChangeRequest
-   **Relationship Type**: Master-detail
-   **Refers To**: ChangeRequest (the master object)

### ConfigurationItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The configuration item that represents the external configuration item record that's related to a change request. This field is a relationship field.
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
-   **Description**: Name of the record.

### RelationshipType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies the type of relationship between a configuration item and the change request.
-   **Possible values**:

    -   `Affected`
    -   `Impacted`

