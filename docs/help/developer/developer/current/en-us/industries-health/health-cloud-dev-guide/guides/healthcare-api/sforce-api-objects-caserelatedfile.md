---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a3e713130ed441d8a025229a2ece6c35d494efc1de2d3e124a4ab1a5b11ffeb
title: CaseRelatedFile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-caserelatedfile.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-caserelatedfile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e37ecae8334838b3595e2a63212ff9e8a7a7099ac58943172c85e0b73352fbdb
products:
  - Health
---

# CaseRelatedFile

Represents the details of a file attached to a case, such as file properties, file processing details, and other additional relevant information. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CaseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The case associated with the case related file.

    This field is a relationship field.

-   **Relationship Name**: Case
-   **Relationship Type**: Master-detail
-   **Refers To**: Case (the master object)

### ContentDocumentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The content document associated with the case related file.

    This field is a relationship field.

-   **Relationship Name**: ContentDocument
-   **Refers To**: ContentDocument

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the case related file.

### ProcessDefinitionReferenceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The batch calc job definition associated with the case related file.

    This field is a relationship field.

-   **Relationship Name**: ProcessDefinitionReference
-   **Refers To**: BatchCalcJobDefinition

### ProcessStage

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the stages during processing.
-   **Possible values**:

    -   `Mapping`
    -   `Processing`
    -   `Staging`

### ProcessStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the current status of the case related file during processing.
-   **Possible values**:

    -   `Complete`
    -   `Failed`
    -   `InProgress`
    -   `InReview`

### SourceDatasetName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the source dataset for processing.

### TargetDatasetName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the target data created through the transformation of the source dataset.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CaseRelatedFileChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [CaseRelatedFileHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

