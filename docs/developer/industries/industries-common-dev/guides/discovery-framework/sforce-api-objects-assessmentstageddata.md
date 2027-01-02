---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d642ba56ac0a1de1c435621a72da1ff39a3e178c16934341b515c7344982288
title: AssessmentStagedData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/sforce-api-objects-assessmentstageddata.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-assessmentstageddata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7b0f111a972b7b9b4959bcf6d0627495b3710cb0e5417207c0ee5929b2b5ff6
products:
  - Industry Solutions
---

# AssessmentStagedData

Represents the responses to assessment questions when a user captures and submits information with the Discovery Framework Data Capture Flow on a mobile device. The information is used to create assessment and related records. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### DynamicDataCaptureId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The Dynamic Data Capture associated with the assessment staged data.

  This field is a relationship field.

- **Relationship Name**: DynamicDataCapture
- **Refers To**: DynamicDataCapture

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Auto-assigned number that identifies the assessment staged data record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who owns the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ParentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The parent associated with the assessment staged data record.

  This field is a relationship field.

- **Relationship Name**: Parent
- **Refers To**: AssessmentStagedData

### Response

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The response to assessment questions as submitted by users, in JSON format.

### ResponseProcessingError

- **Type**: textarea
- **Properties**: Filter, Nillable, Sort
- **Description**: The error encountered while processing the question responses for creating assessment and related records.

### ResponseProcessingStatus

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the processing of question responses, and the creation of the assessment and its related records.
- **Default value**: `Pending`
- **Possible values**:

  - `Completed`
  - `Failed`
  - `Pending`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AssessmentStagedDataChangeEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [AssessmentStagedDataFeed](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [AssessmentStagedDataHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [AssessmentStagedDataOwnerSharingRule](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [AssessmentStagedDataShare](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
