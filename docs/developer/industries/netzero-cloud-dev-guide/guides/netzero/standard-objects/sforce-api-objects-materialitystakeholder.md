---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10444fe4e5da62ab097e4630509c7bf774164ee1e4fdb340b5aa00d79642efb8
title: MaterialityStakeholder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-materialitystakeholder.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-materialitystakeholder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d5dfbe4edb136cdd3ac1a411e1b9aba66e4cf5d2d0824a995a6e23955e640b3
products:
  - Net Zero
---

# MaterialityStakeholder

Represents information about a stakeholder who can be internal or external party having interest in a company. A stakeholder can either affect or be affected by the business. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BusinessRegion

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The business region in which the stakeholder operates. Possible value is:

    -   `Global`

### CategoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The category ID of the stakeholder. This field is a relationship field.
-   **Relationship Name**: Category
-   **Relationship Type**: Lookup
-   **Refers To**: MaterialityStkhldrCatg

### CompanyNameId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the stakeholder's company. This field is a relationship field.
-   **Relationship Name**: CompanyName
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The contact associated with the stakeholder. This field is a relationship field.
-   **Relationship Name**: Contact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The description of the stakeholder.

### InformationSource

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The source of the stakeholder information.
-   **Possible values**:

    -   `Document`
    -   `Interview`
    -   `Other`
    -   `Survey`

### IsInternal

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the stakeholder is internal or external (`true`) or not (`false`).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (`LastReferencedDate`) and not viewed.

### MaterialityAssessmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The materiality assessment associated with the stakeholder. This field is a relationship field.
-   **Relationship Name**: MaterialityAssessment
-   **Relationship Type**: Lookup
-   **Refers To**: MaterialityAssessment

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the stakeholder.

### ProxyUserId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user who submitted the survey responses on behalf of the stakeholder. This field is a relationship field.
-   **Relationship Name**: ProxyUser
-   **Relationship Type**: Lookup
-   **Refers To**: User

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of the stakeholder's response.
-   **Possible values**:

    -   `Complete`
    -   `In Progress`
    -   `New`

### UserId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user associated with the stakeholder. This field is a relationship field.
-   **Relationship Name**: User
-   **Relationship Type**: Lookup
-   **Refers To**: User

### WeightingPercent

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage weighting given to the relevant responses provided by the stakeholder.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [MaterialityStakeholderFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [MaterialityStakeholderHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





