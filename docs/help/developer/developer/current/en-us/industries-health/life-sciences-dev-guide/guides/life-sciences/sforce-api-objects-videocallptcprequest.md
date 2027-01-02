---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0556e962fe0b5b474fa17babd8b05c3d535cbf56fd0892ee87521fff8d6464a
title: VideoCallPtcpRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-videocallptcprequest.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-videocallptcprequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c455c804e8d11a650f9b5a896456c2cc1aa1701f7a2819db7d83fa9ec8e53b55
products:
  - Life Sciences
---

# VideoCallPtcpRequest

Represents information about remote signature request for video call participants, including key details such as status, type, and other relevant information for tracking and managing the signature process. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ExpirationDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date when the video call participant request expires.

### IsSignatureCopyRequested

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether a copy of the signature receipt is required (true) or not (false).
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate`is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the video call participant request.

### RequestInformation

- **Type**: textarea
- **Properties**: Create, Update
- **Description**: The information related to the samples or consent channels requested.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into the object.

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the video call participant request.
- **Default value**: `Requested`
- **Possible values**:

  - `Accepted`
  - `Expired`
  - `Requested`
  - `Verified`

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of the video call participant request.
- **Possible values**:

  - `Request Consent`
  - `Request Inquiry Signature`—Reserved for future use.
  - `Request Signature`

### VideoCallParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The video call participant associated with the video call participant request.

  This field is a relationship field.

- **Relationship Name**: VideoCallParticipant
- **Relationship Type**: Master-detail
- **Refers To**: VideoCallParticipant (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [VideoCallPtcpRequestChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [VideoCallPtcpRequestFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [VideoCallPtcpRequestHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
