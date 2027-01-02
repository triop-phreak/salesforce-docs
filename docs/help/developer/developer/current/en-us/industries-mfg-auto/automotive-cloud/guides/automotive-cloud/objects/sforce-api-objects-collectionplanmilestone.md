---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e5f2f5bd2ebfec4ff3f7609728cd5eef2676dc3f54b7778cc5402f5c086dc2c
title: CollectionPlanMilestone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-collectionplanmilestone.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-collectionplanmilestone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a51c059a3d783b6a0740de932b0410a3c4f1eea24b2c85fdf9e4ac8e6377ff3a
products:
  - Automotive
---

# CollectionPlanMilestone

Represents a milestone in a collection plan, such as a right-to-cure notice or a notice of intent to repossess. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CollectionPlanId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The collection plan record that's associated with the milestone. This field is a relationship field.
-   **Relationship Name**: CollectionPlan
-   **Relationship Type**: Master-Detail
-   **Refers To**: CollectionPlan

### `Description`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the milestone.

### `ExpiredDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The expiration date of the milestone.

### `MilestoneDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date on which the milestone occured.

### `MilestoneType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the type of milestone. Possible values are: `Right-to-Cure Notice Sent`, `Right-to-Cure Period Expired`, `Notice of Intent to Repossess Sent`, `Notice of Sale`, or `Post-Repossession Disclosure Sent`.

### `SourceSystemIdentifier`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique identifier of the milestone in the external system.

### `SourceSystemName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external system from where this record was imported.

### `Stage`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the stage of the milestone. Possible values are: `Active`, `Tentative`, or `Expired`.

### `StageComment`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The comments about the stage of the milestone.

### `UsageType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the usage type of the collection plan milestone. Possible values are: The default value is `Repossession`. `Repossession`, or `Collections & Recovery`.

