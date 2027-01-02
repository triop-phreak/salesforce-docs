---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0ead1a12dc5ad8a811bcc611b8187d4a06659dd645592e89760a32e8e0930a0
title: IncidentConfigurationItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-incidentconfigurationitem.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-incidentconfigurationitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 532e9bb5ebf23ffd2c4663c007b46a80d87aa0404ee0e0be18419ced239fa977
products:
  - Agentforce IT Service
---

# IncidentConfigurationItem

Represents the relationship between an incident and a configuration item reference. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ConfigurationItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The configuration item that represents the external configuration item record that's related to an incident. This field is a relationship field.
-   **Relationship Name**: ConfigurationItem
-   **Refers To**: ConfigurationItem

### IncidentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The incident with which a configuration item is related. This field is a relationship field.
-   **Relationship Name**: Incident
-   **Relationship Type**: Master-detail
-   **Refers To**: Incident (the master object)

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
-   **Description**: Specifies the type of relationship between a configuration item and the incident.
-   **Possible values**:

    -   `Affected`
    -   `Impacted`

