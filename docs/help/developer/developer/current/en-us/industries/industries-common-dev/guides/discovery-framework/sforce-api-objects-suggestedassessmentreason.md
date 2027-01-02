---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f5725fecbf57afc638d9e9b8a65751e274b10b5bbc1c18ca42a9b42210d2efc
title: SuggestedAssessmentReason
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/sforce-api-objects-suggestedassessmentreason.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-suggestedassessmentreason.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec6ac48f72bc9f35e734fd40d287ea558263ad5b32e16e84eb4d1341d3fe52c9
products:
  - Industry Solutions
---

# SuggestedAssessmentReason

Stores the reasons for a suggested assessment. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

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
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the record.

### PrimaryAsmtQuestionResponseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The response value in the primary assessment that triggered the suggested assessment.

  This field is a relationship field.

- **Relationship Name**: PrimaryAsmtQuestionResponse
- **Relationship Type**: Lookup
- **Refers To**: AssessmentQuestionResponse

### PrimaryAssessmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The primary assessment from which a suggested assessment was triggered.

  This field is a relationship field.

- **Relationship Name**: PrimaryAssessment
- **Relationship Type**: Lookup
- **Refers To**: Assessment

### SuggestedAssessmentDefId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The suggested assessment associated with the suggested assessment reason.

  This field is a relationship field.

- **Relationship Name**: SuggestedAssessmentDef
- **Relationship Type**: Lookup
- **Refers To**: SuggestedAssessmentDef

### SuggestionSourceType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the source of the logic by which an assessment was suggested.
- **Possible values**:

  - `Business Rule`
  - `MCG`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [SuggestedAssessmentReasonFeed](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [SuggestedAssessmentReasonHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
