---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11c35f448cedc23ba7978888e2a6f64e0d80ef0814cf737e0279c7fc2f3b6cb4
title: InquiryQuestion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-inquiryquestion.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-inquiryquestion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f2a43579a95b867612385b1ca1e4f861cc681d65516411472d3c48f69dc8bef
products:
  - Life Sciences
---

# InquiryQuestion

Represents a question asked by a healthcare professional (HCP) during an inquiry. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CaseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the case associated with the inquiry question.

  This field is a relationship field.

- **Relationship Name**: Case
- **Relationship Type**: Master-detail
- **Refers To**: Case (the master object)

### Comment

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The additional details or context related to the inquiry question.

### InquiryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID associated with the inquiry.

  This field is a relationship field.

- **Relationship Name**: Inquiry
- **Refers To**: Inquiry

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last referenced a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name assigned to the inquiry question.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who owns this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ProductReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The product associated with the inquiry question.

  This field is a polymorphic relationship field.

- **Relationship Name**: ProductReferenceRecord
- **Refers To**: LifeSciMarketableProduct, Product2

### Question

- **Type**: textarea
- **Properties**: Create, Update
- **Description**: The inquiry question asked by the healthcare professional.

### ResponseStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The indicator for the sales representative to determine whether the question has been answered.
- **Possible values**:

  - `Not Responded`
  - `Responded`

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The ID of the record in the external system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the external system that generated the record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InquiryQuestionChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [InquiryQuestionFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [InquiryQuestionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [InquiryQuestionShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
