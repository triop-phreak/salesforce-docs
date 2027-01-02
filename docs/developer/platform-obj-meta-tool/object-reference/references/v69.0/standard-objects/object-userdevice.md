---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d5e822f679810ac16304c8dd077d0fac10ab7e0d649f53834bc05fed02b484f
title: UserDevice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userdevice.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userdevice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19980be86d3d5ce05a5ffc0b74c5b3ca332bbac850b4da42882fc548792cbb6f
products:
  - Salesforce Platform
---
# UserDevice

Represents information unique to a device.

## Version

Introduced in API version 42.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- You must have View Devices enabled to see devices.

## Fields

### BrowserType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The browser used for login.

### DeviceNativeUid

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** A unique string used to identify a mobile device.

### DeviceType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The device used to log in to Salesforce. The picklist options are:
- **Possible values:**
  - **Desktop** — Desktop
  - **Tablet** — Tablet
  - **iPad** — iPad
  - **iPhone** — iPhone
  - **Phone** — Phone
  - **Unknown** — Unknown

### IsVerified

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Description:** Reserved for future use.
- **Default value:** false

### LastLoginHistoryId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The most recent LoginHistory associated with the device.
- **Relationship name:** LastLoginHistory
- **Relationship type:** relationship
- **Refers to:** [LoginHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-loginhistory.html)

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort, Update
- **Description:** This field is system-generated and can’t be changed.

### PlatformType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The operating system of the device. The picklist options are:

- iOS
- Android
- OSX
- Linux
- Phone
- Windows
- AppleApp
- Blackberry
- Other

### PlatformVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 46.0
- **Description:** The version of the operating system running on the device.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The activity status of the device. The picklist options are:

- Approved
- Pending Approval
- Revoked

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort, Update
- **Description:** The ID of the user.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### UserLastSeen

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** The date and time of the user’s last access.

### UserProvidedDeviceIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** An identifier for the user’s device such as the International Mobile Equipment Identity (IMEI) number or the device serial number.

  **note:** This field isn’t automatically populated. The developer must provide values.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [UserDeviceHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userdevicehistory.md)

