---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af8701c4b01ebd52943b9ab1337593550504f4773c9aacb7fd77571940029e6c
title: AsmtQstnMaterialityTpc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-asmtqstnmaterialitytpc.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-asmtqstnmaterialitytpc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3efe16d47b075b36890ac152c72170114b927fc7d1d0e1d9d5348451bce8a4f
products:
  - Net Zero
---

# AsmtQstnMaterialityTpc

Represents a junction between a materiality topic and an assessment question. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentQuestionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The assessment question associated with the record. This field is a relationship field.
-   **Relationship Name**: AssessmentQuestion
-   **Relationship Type**: Master-detail
-   **Refers To**: AssessmentQuestion (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### MaterialityTopicId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The materiality topic associated with the record. This field is a relationship field.
-   **Relationship Name**: MaterialityTopic
-   **Refers To**: MaterialityTopic

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AsmtQstnMaterialityTpcHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

