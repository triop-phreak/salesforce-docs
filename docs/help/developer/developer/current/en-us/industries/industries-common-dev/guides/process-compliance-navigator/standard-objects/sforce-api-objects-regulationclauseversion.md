---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cb1377aaa7fa1eb455f929a4980d05a45247933f8b2a5a4fe80be3f8c6a1b56
title: RegulationClauseVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-regulationclauseversion.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-regulationclauseversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13f56000965bce5b30d178ea053580645e5d7b0557a99572af7e02907dec799d
products:
  - Industry Solutions
---

# RegulationClauseVersion

Represents the version of the Regulation Clause that tracks amendments. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ChangeSummary

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: A description of the changes or revisions made in the regulation clause version.

### ClauseText

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The clause text of the regulation clause version.

### ContentDocumentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The content document associated with the record.

  This field is a relationship field.

- **Relationship Name**: ContentDocument
- **Refers To**: ContentDocument

### EffectiveFrom

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The effective start date of the regulation clause version.

### EffectiveTo

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The expiry date of the regulation clause version.

### IsAiGenerated

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the version of a regulation clause is extracted using Generative AI (true) or not (false).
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
- **Properties**: Filter, Group, idLookup, Sort
- **Description**: The name for the record.

### RegulationClauseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The regulation clause associated with the regulation clause version.

  This field is a relationship field.

- **Relationship Name**: RegulationClause
- **Relationship Type**: Master-detail
- **Refers To**: RegulationClause (the master object)

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the regulation clause version.
- **Possible values**:

  - `Active`
  - `Draft`
  - `Published`
  - `Retired`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [RegulationClauseVersionChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [RegulationClauseVersionFeed](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [RegulationClauseVersionHistory](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
