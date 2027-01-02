---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b00972e4c92ffd9889a901660c943533394de119f2f3825bbfdd76b570f2ff7
title: IndividualApplicationItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-individualapplicationitem.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-individualapplicationitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7efe40e2d6747169edc34a1e15b9eedc3c87af2d5781d4f6d60843d9cf93108
products:
  - Energy and Utilities
---

# IndividualApplicationItem

Captures individual application input data that is used during run-time. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only with the EAndU Cloud Program Access permission set.

## Fields

### IndividualApplicationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Individual Application parent object associated with the Individual Application Item. This field is a relationship field.
-   **Relationship Name**: IndividualApplication
-   **Relationship Type**: Lookup
-   **Refers To**: IndividualApplication

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the object related to the Individual Application.

### RelatedItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: This field is a polymorphic relationship field.
-   **Relationship Name**: RelatedItem
-   **Relationship Type**: Lookup
-   **Refers To**: Benefit, Program, ProgramProduct

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the approval status of the Individual Application.
-   **Possible values**:

    -   `Approved`
    -   `Declined`
    -   `In Progress`
    -   `Pending`

### SelectedValues

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The values selected in the individual application.

### WorkReportLineItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The WorkReportLineItem associated with the individual application.
-   **Relationship Name**: WorkReportLineItem
-   **Relationship Type**: Lookup
-   **Refers To**: WorkReportLineItem

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [IndividualApplicationItemChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [IndividualApplicationItemFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [IndividualApplicationItemHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [IndividualApplicationItemOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [IndividualApplicationItemShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

