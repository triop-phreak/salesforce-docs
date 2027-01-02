---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdb5347b87501a99dca4786683b4b1fc987de32bf94374b912877e767f7ea2c5
title: DocumentExtractionRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-sforce-api-objects-documentextractionrequest.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-documentextractionrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 491671adbae30e5cf6fa894661869942fae18326016a5ea8c65dd09b9a1007dd
products:
  - Health
---

# DocumentExtractionRequest

Represents a request to extract documents. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContentDocumentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the document.

    This field is a relationship field.

-   **Relationship Name**: ContentDocument
-   **Refers To**: ContentDocument

### DocumentUploadMethod

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies whether the document was added manually by a user or automatically by the system.
-   **Possible values**:

    -   `Automatic`
    -   `Manual`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this document.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the document.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this document.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ServiceType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the category for the type of service being provided.
-   **Possible values**:

    -   `OpenAIComplianceClauseExtraction`
    -   `IntelligentDocumentProcessing`
    -   `EinsteinGPTService`

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the document clause extraction review status.
-   **Possible values**:

    -   `ExtractionFailed`
    -   `ExtractionInProgress`
    -   `ReviewCompleted`
    -   `ReviewExpired`
    -   `ReviewInProgress`
    -   `ReviewNotStarted`
    -   `SaveCompleted`
    -   `SaveFailed`
    -   `SaveInProgress`

### StatusReason

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reason for the record's current status.

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the usage type of the document extraction request.
-   **Possible values**:

    -   `CaseIntakeForm`
    -   `CompliancePolicyClauseExtraction`
    -   `DiseaseDefinition`
    -   `RegulationClauseExtraction`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DocumentExtractionRequestOwnerSharingRule](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [DocumentExtractionRequestShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

