---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a17b4d7838c8177eaf0ceedb4ef09c7075365a14bbc6e45b4dc215e723b4ed6
title: ContactPointSocial
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-contactpointsocial.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-contactpointsocial.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb12d8c0180f9d2bd706d389903456f9b935e8534abcdb9973adb64d9a041ea4
products:
  - Life Sciences
---

# ContactPointSocial

Represents social media identifiers or contact points for an individual or account. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the contact point social record is active (`true`) or not (`false`).

  Available in API version 69.0 and later.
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
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the contact point social record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who owns this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ParentReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the account or contact's parent record.

  This field is a polymorphic relationship field.

- **Relationship Name**: ParentReferenceRecord
- **Refers To**: Account, Individual

### ProfilePictureUrl

- **Type**: url
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The link or URL to the contact or account's profile picture on a social platform.

### SocialHandleIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID associated with the contact or account's profile on a social platform.

### SocialHandleName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the contact or account's profile on the social platform.

### SocialPlatformProvider

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The name of the social platform the profile is from.
- **Possible values**:

  - `WeChat`
  - `X`
  - `Facebook`
  - `WhatsApp`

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

- [ContactPointSocialChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [ContactPointSocialFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ContactPointSocialHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ContactPointSocialShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
