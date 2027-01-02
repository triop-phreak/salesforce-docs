---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2dd77c87351fcefbb44f75ad1dd4435860648e3a245f97138c00c0110c0ca8b
title: AssessmentReason
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/sforce-api-objects-assessmentreason.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-assessmentreason.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2ecb55d1967be3d64be131f67055280bd76a8a26d79a3449f1fdc294a00a296
products:
  - Industry Solutions
---

# AssessmentReason

Represents the reasons for an assessment such as the associated coverage information. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date when the record was last referenced.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date when the record was last viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the record.

### ParentAssessmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The parent assessment record that this assessment record belongs to.

  This field is a relationship field.

- **Relationship Name**: ParentAssessment
- **Relationship Type**: Master-detail
- **Refers To**: Assessment (the master object)

### ReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The reason for the assessment.

  This field is a polymorphic relationship field.

- **Relationship Name**: ReferenceRecord
- **Refers To**: ClinicalServiceRequest, MedicationRequest

### ReferenceValue

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The assessment reason in JSON format when there is no Salesforce record to be added as the reference record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AssessmentReasonChangeEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [AssessmentReasonFeed](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [AssessmentReasonHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
