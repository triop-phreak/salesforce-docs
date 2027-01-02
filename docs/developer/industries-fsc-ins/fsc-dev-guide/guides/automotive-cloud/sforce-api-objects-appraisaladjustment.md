---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a80c1a27b92ab221523445805e301431525345232b5444154700b70f132b0799
title: AppraisalAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/automotive-cloud/sforce-api-objects-appraisaladjustment.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-appraisaladjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cf284d8244baa5b68dcd656857062b596fb0e8218b87a856fd963cc00f9cb56
products:
  - Financial Services
---

# AppraisalAdjustment

Represents an adjustment for the appraisal or an appraisal item. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `AdjustedById`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The contact or the user that performs the adjustment. This field is a polymorphic relationship field.
-   **Relationship Name**: AdjustedBy
-   **Refers To**: Contact, User

### `AdjustmentValue`

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The positive or negative value of the appraisal adjustment.

### `AppraisalId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The appraisal record for which an adjustment is made. This field is a relationship field.
-   **Relationship Name**: Appraisal
-   **Relationship Type**: Master-detail
-   **Refers To**: Appraisal (the master object)

### `AppraisalItemId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The appraisal item record for which an adjustment is made This field is a relationship field.
-   **Relationship Name**: AppraisalItem
-   **Refers To**: AppraisalItem

### `Description`

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the appraisal adjustment.

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp indicating the last time the current user viewed a related record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp indicating when the current user last viewed this record.

### `Name`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the appraisal adjustment.

### `Status`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the adjustment. Default values are:

-   `Approved`
-   `InReview`—Under Review
-   `Rejected`

### `Type`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the appraisal adjustment. Possible values are: `Negative`, or `Positive`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [AppraisalAdjustmentChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.

