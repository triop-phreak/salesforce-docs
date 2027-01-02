---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ba6aeac204b0cdac7576fee753ff235e3202176354f033dcc226af015986605
title: OmniProcessAsmtQuestionVer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/sforce-api-objects-omniprocessasmtquestionver.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-omniprocessasmtquestionver.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb1d1916d700202dbd06e0394e6e8498d76fe562d6a496f978555f0a2a8f3307
products:
  - Industry Solutions
---

# OmniProcessAsmtQuestionVer

Represents a junction between an OmniScript process and an assessment question version. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentQuestionVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The ID of assessment question version associated with the Omni Process assessment question version record.

  This is a relationship field.

- **Relationship Name**: AssessmentQuestionVersion
- **Relationship Type**: Lookup
- **Refers To**: AssessmentQuestionVersion

### IsImportant

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the assessment question version is important (`true`) or not (`false`).

  Available in API version 59.0 and later.

- **Default value**: `false`

### IsPrefill

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the assessment question version is prefilled (`true`) or not (`false`).

  Available in API version 60.0 and later.

- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Required. The name of the Omni Process assessment question version record.

### OmniProcessElementId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The ID of the Omni Process element associated with the Omni Process assessment question version record.

  This is a relationship field.

- **Relationship Name**: OmniProcessElement
- **Relationship Type**: Lookup
- **Refers To**: OmniProcessElement

### OmniProcessId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The ID of the Omni Process associated with the Omni Process assessment question version record.

  This is a relationship field.

- **Relationship Name**: OmniProcess
- **Relationship Type**: Lookup
- **Refers To**: OmniProcess

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who created the relationship record.

  This is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### QuestionWeight

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: A non-negative weight assigned to the question in the Omni process. Higher values give the question more weight. This field is available in API version 67.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [OmniProcessAsmtQuestionVerChangeEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [OmniProcessAsmtQuestionVerFeed](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [OmniProcessAsmtQuestionVerHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [OmniProcessAsmtQuestionVerOwnerSharingRule](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [OmniProcessAsmtQuestionVerShare](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
