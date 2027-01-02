---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ea412256dd94074615ab81cb3e424ee5b42bed4f6d255a50b06ed2656fa1f77
title: AssetServiceRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-assetservicerequest.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-assetservicerequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ff4eec6bca37faf8497a12ccc584e3239194d85b0ddfd5454293fa247658a90
products:
  - Agentforce IT Service
---

# AssetServiceRequest

Junction entity used to link Multiple ServiceRequest to an Asset and Multiple Assets to a ServiceRequest This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Asset associated with this record. This field is a relationship field.
-   **Relationship Name**: Asset
-   **Refers To**: Asset

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the asset service request was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the asset service request was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An auto-assigned number that identifies the asset service request.

### ServiceRequestId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ServiceRequest associated with this record. This field is a relationship field.
-   **Relationship Name**: ServiceRequest
-   **Relationship Type**: Master-detail
-   **Refers To**: ServiceRequest (the master object)

