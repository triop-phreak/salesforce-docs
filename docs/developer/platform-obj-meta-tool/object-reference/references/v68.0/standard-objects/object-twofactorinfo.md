---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c41926bd1fa9dfcfaccdea8fdb65375d05c3b83f98a72f8f466394c6ab40efb
title: TwoFactorInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-twofactorinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-twofactorinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0ecaa562301f5dc7a24d9302f0ebbc31e38c8b6af5e3b82f6cf1710ebe90fc6
products:
  - Salesforce Platform
---
# TwoFactorInfo

Stores a user’s secret for multi-factor operations. Use this object when customizing multi-factor authentication in your organization. (Note that multi-factor authentication was formerly called two-factor authentication.)

## Version

Introduced in API version 32.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- You need the Manage Multi-Factor Authentication in API permission to create or update this object.

## Fields

### SharedKey

- **Type:** string
- **Properties:** Create, Group, Sort, Update
- **Description:** This field is never read-enabled, though it is write-enabled. A request for this value always returns `null`. The value must be a base32-encoded string of a 20-byte secret.

You can use the Apex method `Auth.SessionManagement.getQrCode()` to get a value to write to this field.

  **note:** If you write a secret to this field, in API version 37.0 and later the user gets an email notification that a new identity verification method was added to the user’s account.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The multi-factor method.
- **Possible values:**
  - **TOTP** — TOTP — The time-based one-time password.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID for the user who’s associated with the authentication secret.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

