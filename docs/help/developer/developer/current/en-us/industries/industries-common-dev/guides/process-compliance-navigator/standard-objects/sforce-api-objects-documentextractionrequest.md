---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c56429e842fee18a17006e27eaa14bb0e044d4c797c9116d83506cd09813572
title: DocumentExtractionRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-documentextractionrequest.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-documentextractionrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60dc894b80adc0d145911f99be6c259f0226454bb0cfa74ae71776dbdb59165c
products:
  - Industry Solutions
---

# DocumentExtractionRequest

Represents a request to extract documents. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContentDocumentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the document.

  This field is a relationship field.

- **Relationship Name**: ContentDocument
- **Refers To**: ContentDocument

### ExtractedClauseCount

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The number of clauses extracted during the extraction review process.

### ExtractionReferenceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the extraction reference associated with the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: ExtractionReference
- **Refers To**: AINaturalLangProcessRslt

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this document.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the document.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this document.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### PageSelection

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The pages of the document to extract clauses from.

### ServiceType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the category for the type of service being provided.
- **Possible values**:

  - `EinsteinGPTService`
  - `OpenAIComplianceClauseExtraction`

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the document clause extraction review status.
- **Possible values**:

  - `ExtractionFailed`
  - `ExtractionFailedInternalServerError`
  - `ExtractionFailedReviewRequired`
  - `ExtractionFailedSetupConfigError`
  - `ExtractionInProgress`
  - `PostSaveCompleted`
  - `PostSaveFailed`
  - `PostSaveInProgress`
  - `PostTransformFailed`
  - `PostTransformInProgress`
  - `ReviewCompleted`
  - `ReviewExpired`
  - `ReviewInProgress`
  - `ReviewNotStarted`
  - `SaveCompleted`
  - `SaveFailed`
  - `SaveFailedInternalServerError`
  - `SaveInProgress`
  - `SaveFailedReviewRequired`
  - `SaveFailedSetupConfigError`
  - `ValidationCompleted`
  - `ValidationFailed`
  - `ValidationInProgress`

### StatusReason

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The reason for the record's current status.

### UsageType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the usage type of the document extraction request.
- **Possible values**:

  - `ComplianceClauseExtraction`—Compliance Clause Extraction
  - `CompliancePolicyClauseExtraction`—Compliance Policy Clause Extraction
  - `RegulationClauseExtraction`—Regulation Clause Extraction

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DocumentExtractionRequestChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [DocumentExtractionRequestFeed](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [DocumentExtractionRequestHistory](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.


- [DocumentExtractionRequestShare](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
