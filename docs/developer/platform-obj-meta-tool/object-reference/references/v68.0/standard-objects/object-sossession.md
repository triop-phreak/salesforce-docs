---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb01a405d9fa785f9e16e644b0986a671e18ea3cfca30cc165678667101e1458
title: SOSSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-sossession.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sossession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee99f52ebc83ad3f3e0cd94a6952e44e202286630a92cd055fb8d0211665f61b
products:
  - Salesforce Platform
---
# SOSSession

This object is automatically created for each SOS session and stores information about the session. This object is available in API versions 34.0 and later.

## Version

Introduced in API version 34.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AppVersion

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The version of the customer’s mobile application in which SOS is implemented.

### CaseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the case that’s associated with the SOS session.

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the contact that’s associated with the SOS session.

### DeploymentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the SOS deployment that the SOS session originated from.

### EndTime

- **Type:** dateTime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time that the SOS session ended.

### IpAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** To protect the customer’s privacy, this field is now blank.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time that the session record was last referenced by a user.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time that the session record was last viewed.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, Sort
- **Description:** The name of the session.

### OpentokSession

- **Type:** encryptedstring
- **Properties:** Create, Nillable, Update
- **Description:** The ID of the OpenTok session that’s associated with the SOS video call.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The ID of the session record’s owner.

### SessionDuration

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The amount of time that the SOS session lasted.

### SessionRecordingUrl

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The URL where the SOS session recording is stored.

### SosVersion

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The version of SOS that was used in your organization’s mobile application when this session occurred.

### StartTime

- **Type:** dateTime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time that the SOS session began.

### SystemInfo

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Information about the customer’s mobile device from which the SOS call originated, such as the device’s operating system.

### WaitDuration

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The amount of time the customer waited before an agent accepted the SOS session and the call began.

## Usage

Use this object to query and manage SOS session records.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SOSSessionFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [SOSSessionHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [SOSSessionOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [SOSSessionShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

