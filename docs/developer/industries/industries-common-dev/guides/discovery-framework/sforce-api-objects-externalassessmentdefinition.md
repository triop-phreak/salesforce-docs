---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bd1b1d5dda881a7c836438c27f94f8b2e6559b1bd5d4111fdc5088b213b763a
title: ExternalAssessmentDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/sforce-api-objects-externalassessmentdefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-externalassessmentdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6b516d127d98ed1f8404629257346b1f44ad9d6b60c053028aae4524bbf49db
products:
  - Industry Solutions
---

# ExternalAssessmentDefinition

Stores information about external assessments. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentCategory

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the guideline category the external assessment belongs to.
- **Possible values**:

  - `CCG`
  - `TC`

### AssessmentContentVersion

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The version number of the external assessment's content.

### CustomAssessmentDisclaimer

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: A disclaimer for custom assessments sent by the external API.

### ExternalIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The unique identifier of the external assessment.

### IsCustomAssessment

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the external assessment is a custom assessment authored by the user (true) or an out-of-the-box assessment (false).
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user viewed this record.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who created the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### SourceSystemName

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The source system from which the record was retrieved.
- **Possible values**:

  - `MCG`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ExternalAssessmentDefinitionFeed](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ExternalAssessmentDefinitionHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [ExternalAssessmentDefinitionShare](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
