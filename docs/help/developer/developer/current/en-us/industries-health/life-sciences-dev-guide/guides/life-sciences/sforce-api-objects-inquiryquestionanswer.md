---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6ca2795009c683e9ab7783cf42a826e8a92b01dec41516943462049cfe8ada7
title: InquiryQuestionAnswer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-inquiryquestionanswer.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-inquiryquestionanswer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 267b3db414da6300345241c0fc57ba9bb9a3c447704b1852acdb390e0556a34c
products:
  - Life Sciences
---

# InquiryQuestionAnswer

Represents the answer provided by the Medical Science Liaison (MSL) to the inquiry question. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Comment

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The additional details related to the response provided for the inquiry question.

### InquiryQuestionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID associated with the inquiry question.

  This field is a relationship field.

- **Relationship Name**: InquiryQuestion
- **Refers To**: InquiryQuestion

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
- **Description**: The name assigned to the answer of the inquiry question.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who owns this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### Response

- **Type**: textarea
- **Properties**: Create, Update
- **Description**: The answer or response provided to the inquiry question.

### ResponseContactPointRecId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The contact method used to deliver the response.

  This field is a polymorphic relationship field.

- **Relationship Name**: ResponseContactPointRec
- **Refers To**: ContactPointAddress, ContactPointEmail, ContactPointPhone

### ResponseDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the response was provided.

### ResponseDurationDays

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The number of days taken to provide a response to the inquiry.

  This field is a calculated field.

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

- [InquiryQuestionAnswerChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [InquiryQuestionAnswerFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [InquiryQuestionAnswerHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [InquiryQuestionAnswerShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
