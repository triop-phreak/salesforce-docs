---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 032472df19966a4523e373eccabb2ad77bfceb995eccbc2d039c6185adf46e60
title: ResearchStdyCmprGroupCndt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-researchstdycmprgroupcndt.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-researchstdycmprgroupcndt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2464053d146fafd59419ec6916c2a5d637618e9b4d7978a358dc7e1f04e5887d
products:
  - Life Sciences
---

# ResearchStdyCmprGroupCndt

Represents the junction between a research study control group and a research study candidate. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CandidateAllocSourceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The context through which the research study candidate is mapped to the research study group.

  This field is a polymorphic relationship field.

- **Relationship Name**: CandidateAllocSource
- **Refers To**: ResearchStudyRndmBlockSlot, devopsimpkg11\_\_CardFrameworkConfiguration\_\_c, devopsimpkg11\_\_DRBatchQueue\_\_c, devopsimpkg11\_\_DRBulkData\_\_c, devopsimpkg11\_\_DREncryption\_\_c, devopsimpkg11\_\_DRWorker\_\_c, devopsimpkg11\_\_Interface_DRGeneric\_\_c, devopsimpkg11\_\_TestResult\_\_c, devopsimpkg11\_\_TriggerSetup\_\_c, devopsimpkg11\_\_UISettings\_\_c, devopsimpkg11\_\_VlocityDataPack\_\_c, devopsimpkg11\_\_VlocityDocuSignTemplate\_\_c, devopsimpkg11\_\_VlocityErrorLogEntry\_\_c, devopsimpkg11\_\_VlocityScheduledJob\_\_c, devopsimpkg11\_\_VlocityTrackingEntry\_\_c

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
- **Description**: The name of the research study comparison group candidate.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the object assigned to the territory.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ResearchStudyCandidateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The research study candidate associated with the research study candidate group.

  This field is a relationship field.

- **Relationship Name**: ResearchStudyCandidate
- **Refers To**: ResearchStudyCandidate

### ResearchStudyCmprGroupId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The research study group associated with the research study candidate group.

  This field is a relationship field.

- **Relationship Name**: ResearchStudyCmprGroup
- **Refers To**: ResearchStudyCmprGroup

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ResearchStdyCmprGroupCndtFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ResearchStdyCmprGroupCndtHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ResearchStdyCmprGroupCndtShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
