---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7aa3ab30cef8def20529c2a381bbcd0d8bd98be642d6ad5da2c971ee88dffb7
title: UserDeviceApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-userdeviceapplication.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userdeviceapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aad37e11b8ad0f3059a3bb8ae03b124f8193999b0af85c18a64a7257dae96279
products:
  - Salesforce Platform
---
# UserDeviceApplication

Represents information on applications installed on a device that is accessing Salesforce.

## Version

Introduced in API version 43.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- You must have View Devices enabled to see devices.

## Fields

### ApplicationType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of application used to log in to Salesforce.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** This field is system-generated and cannot be changed.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The activity status of the device application. The picklist options are:

- Approved
- Pending Approval
- Revoked

### UserDeviceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique identifier used to identify a device when tracking events. `UserDeviceId` is a generated value that’s created when the mobile app is initially run after installation.
- **Relationship name:** UserDevice
- **Relationship type:** relationship
- **Refers to:** [UserDevice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userdevice.html)

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the user.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

