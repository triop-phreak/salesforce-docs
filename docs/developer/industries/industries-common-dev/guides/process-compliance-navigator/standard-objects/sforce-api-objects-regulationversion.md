---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 972a86f86bc76ab243095b087e8085d84cd173aada273bf516f51c011d833582
title: RegulationVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-regulationversion.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-regulationversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53ff2897ecc27bddda12ca17389ac89584b610c387b13f7b3d6c08257776c5ff
products:
  - Industry Solutions
---

# RegulationVersion

Represents the version of the Regulation that tracks amendments. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ChangeSummary

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: A description of the changes or revisions made in the regulation version.

### EffectiveFrom

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The effective start date of the regulation version.

### EffectiveTo

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The expiry date of the regulation version.

### ImpactAnalysisStatus

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The status of the async impact analysis job.
- **Default value**: `NotStarted`
- **Possible values**:

  - `Completed`
  - `Failed`
  - `InProgress`
  - `NotStarted`

### LastImpactAnalysisJobDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date when the most recent impact analysis job was generated.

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

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who created the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ReferenceDocumentList

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The links to official texts and relevant documents, such as regulatory texts, guidance documents, interpretations or official communications from regulatory authorities.

### RegulationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent regulation associated with the regulation version.

  This field is a relationship field.

- **Relationship Name**: Regulation
- **Relationship Type**: Master-detail
- **Refers To**: Regulation (the master object)

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the regulation version.
- **Possible values**:

  - `Active`
  - `Draft`
  - `Published`
  - `Retired`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [RegulationVersionChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [RegulationVersionFeed](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [RegulationVersionHistory](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [RegulationVersionShare](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
