---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa1ab106b23d02cd6ad6ac7c4a266530de5cf11dd7602b85a840a86d0df07751
title: AssetActivityFieldChange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-assetactivityfieldchange.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-assetactivityfieldchange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9e6cffbdbca9d986ace5199c6521da426ea36ba2f8217c38516906f50050d80
products:
  - Agentforce IT Service
---

# AssetActivityFieldChange

Represents a change to an asset field value that occurred during an asset activity. This object is available in API version 67.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### ActivityTimestamp

-   **Type**: dateTime
-   **Properties**: Filter, Sort
-   **Description**: The date and time when the field value was updated.

### AssetActivityId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The asset activity associated with the field change. This field is a relationship field.
-   **Relationship Name**: AssetActivity
-   **Relationship Type**: Master-detail
-   **Refers To**: AssetActivity (the master object)

### ChangeSource

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The source or event that initiated the change.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date the product is expected to be picked up.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the product request was last viewed.

### ModifiedById

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The user who performed the update. This field is a relationship field.
-   **Relationship Name**: ModifiedBy
-   **Refers To**: User

### ModifiedField

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The name of the field on the asset that was updated.
-   **Possible values**:

    -   `Account`
    -   `Location`
    -   `Status`

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the asset.

### NewValue

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The value of the field after the update.

### OldValue

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The value of the field before the update.

