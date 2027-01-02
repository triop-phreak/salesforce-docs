---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 540393fc010b43fdec2f92728e690a2edf359c697a703503d36837f87bf7588a
title: PersonAccountOwnerPowerUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-personaccountownerpoweruser.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-personaccountownerpoweruser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 914831fa278fe70923a6bf4d4cedab19b51af85f0adace9e31ad23b25fc64fe6
products:
  - Salesforce Platform
---
# PersonAccountOwnerPowerUser

Represents a user who can own more than 50,000 customer or partner portal accounts. Person account owner power users can own a large number of either customer or partner users. They can’t change their role, look up to a parent role, or reparent their role. Person account owner power user objects can't be created if deferred sharing is turned on for your org. This object is available in API version 57.0 and later.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Version

Introduced in API version 57.0.

## File Suffix and Directory Location

PersonAccountOwnerPowerUser components are stored in the **personAccountOwnerPowerUsers** directory. Files use the **.personAccountOwnerPowerUser** file extension.

## Fields

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique name of the object in the API.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label entered when the person account owner power user is created.

### portalType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The type of portal user account that the person account owner power user can own.

### user

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique ID associated with the person account owner power user.

