---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76ca34b82dbcf4a09d9b1484adce38b8b4d9b066877e2da5fac805d15e518c71
title: DocumentExtractionRqstStep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-sforce-api-objects-documentextractionrqststep.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-documentextractionrqststep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4125f449bf5ba096d1dba868b26990833a7ef9a55e88155783f9f4f5f0e27473
products:
  - Health
---

# DocumentExtractionRqstStep

Represents each step involved in the document extraction request process. This object is available in API version 64.0 and later.

## Example

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DocumentExtractionRequestId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent document extraction request associated with the document extraction request step.

  This field is a relationship field.

- **Relationship Name**: DocumentExtractionRequest
- **Relationship Type**: Master-detail
- **Refers To**: DocumentExtractionRequest (the master object)

### InputData

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The JSON input required for the current document extraction request step.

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
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Name of the document extraction request step.

### OutputData

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The JSON output of the current step, which is passed as input for the next step.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the document extraction request step.
- **Possible values**:

  - `Completed`
  - `Error`
  - `InProgress`
  - `New`

### StatusReason

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The reason for the document extraction request step status.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of document extraction request step.
- **Possible values**:

  - `Extract`
  - `Save`
  - `Transform`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DocumentExtractionRqstStepHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
