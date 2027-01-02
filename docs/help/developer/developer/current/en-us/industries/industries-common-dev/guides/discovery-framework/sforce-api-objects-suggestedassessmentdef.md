---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d68b7a9cd78ec1cad9ba0a5ac44785d87179189f0629df959b6bffc84efe2d88
title: SuggestedAssessmentDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/sforce-api-objects-suggestedassessmentdef.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-suggestedassessmentdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da4bdaef8dce33bc323ff880fd2cf508b080fb9fa34bc6cee94628d1b9a59983
products:
  - Industry Solutions
---

# SuggestedAssessmentDef

Stores information about suggested assessments. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentDefinitionRefId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The reference record of the object associated with the suggested assessment.

  This field is a polymorphic relationship field.

- **Relationship Name**: AssessmentDefinitionRef
- **Relationship Type**: Lookup
- **Refers To**: ExternalAssessmentDefinition, OmniProcess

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

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who created the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### PartyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The party for whom the assessment is suggested.

  This field is a polymorphic relationship field.

- **Relationship Name**: Party
- **Relationship Type**: Lookup
- **Refers To**: Account

### SourceContextId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The context from which the suggested assessment definition record was created.

  This field is a polymorphic relationship field.

- **Relationship Name**: SourceContext
- **Relationship Type**: Lookup
- **Refers To**: Case, ClinicalServiceRequest

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the suggested assessment.
- **Possible values**:

  - `Completed`
  - `Ignored`
  - `InProgress`—In Progress
  - `Suggested`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [SuggestedAssessmentDefFeed](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [SuggestedAssessmentDefHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [SuggestedAssessmentDefShare](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
