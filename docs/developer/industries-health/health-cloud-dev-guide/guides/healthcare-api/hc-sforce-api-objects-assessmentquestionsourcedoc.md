---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 476e56283f0e4e5da15ef5322d972d4ac09c062b275ff05d92096e922c3b7628
title: AssessmentQuestionSourceDoc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-sforce-api-objects-assessmentquestionsourcedoc.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-assessmentquestionsourcedoc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06362f8641a37ff97e825af4038e8f80ad7b03402efbef99a16456b43eebd1a0
products:
  - Health
---

# AssessmentQuestionSourceDoc

Represents assessment questions and their source document. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContentDocumentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The content document that's the source of the assessment questions.

  This field is a relationship field.

- **Relationship Name**: ContentDocument
- **Relationship Type**: Lookup
- **Refers To**: ContentDocument

### ContentVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The content version associated with the content document that's the source of the assessment questions.

  This field is a relationship field.

- **Relationship Name**: ContentVersion
- **Relationship Type**: Lookup
- **Refers To**: ContentVersion

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time when the record was last referenced.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time when the record was last viewed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The owner of the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### QuestionCreationType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies how the assessment questions are created from the source document.
- **Possible values**:

  - `GenAI`

### QuestionReviewStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the review status of the assessment questions created from the source document.
- **Possible values**:

  - `Completed`
  - `InProgress`
  - `NotStarted`

