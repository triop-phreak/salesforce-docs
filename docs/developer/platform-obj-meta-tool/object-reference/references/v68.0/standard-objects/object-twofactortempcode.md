---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc0332fb9b1451cd3e609d4c7c07eb537a8f90391e0dba58276fcd7f7006cb69
title: TwoFactorTempCode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-twofactortempcode.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-twofactortempcode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69255113a02053ee92146c7409e81b034ee69bacff3a231b3d365dadc307fc6e
products:
  - Salesforce Platform
---
# TwoFactorTempCode

Stores information about a user’s temporary verification code for confirming their identity when logging in.

## Version

Introduced in API version 37.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- You need the Manage Multi-Factor Authentication in API permission to access this object. (Note that multi-factor authentication was formerly called two-factor authentication.)

## Fields

### Expiration

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** The date and time when the temporary verification code expires. The code expires in 1 to 24 hours after it’s generated. Salesforce admins and non-admin users with the Manage Multi-Factor Authentication in User Interface permission set the expiration time when generating the code.

### Identifier

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique identifier for the temporary code. This is a required field that can take any value.

### TempCode

- **Type:** encryptedstring
- **Description:** A request for this value always returns `null`.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID for the user who’s associated with the temporary verification code.
- **Relationship name:** User
- **Relationship type:** masterdetail
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

