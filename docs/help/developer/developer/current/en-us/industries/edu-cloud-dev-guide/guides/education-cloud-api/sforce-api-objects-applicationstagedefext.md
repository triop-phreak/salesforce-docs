---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10d21df4041308d1657f216ebb9fd9102e0b7a8632f165516789be16ba9f2627
title: ApplicationStageDefExt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-applicationstagedefext.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applicationstagedefext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0006121ff720b544b92eef69ba269041101599c8c040b1ef6c7f939d1e32fba
products:
  - Education
---

# ApplicationStageDefExt

Represents the translation of a stage of an application. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicationStageDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The application stage definition record that's related to the application stage definition translation.

    This field is a relationship field.

-   **Relationship Name**: ApplicationStageDefinition
-   **Relationship Type**: Master-Detail
-   **Refers To**: ApplicationStageDefinition

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The translated description of the application stage definition.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The translated name of the application stage definition.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicationStageDefExtFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ApplicationStageDefExtHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

