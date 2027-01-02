---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be3bf5bfff522a1b3be9bf171ded70b9f373aa5675843346436d040efe010c3f
title: IndividualApplicationTaskItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-individualapplicationtaskitem.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-individualapplicationtaskitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5efa5ac78db561f73c4e3382463e256f2fd951312a756a39e4e95c454909eab
products:
  - Education
---

# IndividualApplicationTaskItem

Represents a junction between an Application Item and an Individual Application Task. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicationItem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Application Item associated with the Individual Application Task Item.

### ApplicationItemType

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of Application Item associated with the Individual Application Task Item.

### IndividualApplicationTaskId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Individual Application Task associated with the Individual Application Task Item.

    This field is a relationship field.

-   **Relationship Name**: IndividualApplicationTask
-   **Relationship Type**: Master-detail
-   **Refers To**: IndividualApplicationTask (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (LastReferencedDate) but not viewed it.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**

### SequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The sequence number of the individual application task item.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [IndividualApplicationTaskItemHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

