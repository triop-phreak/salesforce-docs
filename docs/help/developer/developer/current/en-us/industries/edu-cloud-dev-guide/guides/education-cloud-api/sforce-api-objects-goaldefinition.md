---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c739bbed4b0909c6a4d52d8444ceefa1c6390fb31cd11d224a6caace5fec324
title: GoalDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-goaldefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-goaldefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a77d5bf552b59a4b820df790b01d0923be4e3b0b01635978c366c6c2935a3c7d
products:
  - Education
---

# GoalDefinition

The definition of a care plan goal in the reusable PGI library that’s a part of Integrated Care Management. When instantiated, GoalDefinition records create GoalAssignment records that serve as goals in care plans. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Category

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The category that the defined goal belongs to.
-   **Possible values**:

    -   `Academic`
    -   `Extra Curricular`
    -   `Well-Being`

### Type

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the defined goal.
-   **Default value**: `Individual`
-   **Possible values**:

    -   `Individual`—Intermediate Goal
    -   `Strategic`—Top Goal

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: This field is not used in Integrated Care Management.
-   **Possible values**:

    -   `Improvement`

For more information, see [GoalDefinition in Health Cloud](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_icm_goaldefinition.htm).

