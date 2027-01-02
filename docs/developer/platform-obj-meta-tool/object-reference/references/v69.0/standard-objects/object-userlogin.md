---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c19af022696d5362761263e9a02a731838d44b1f25123761e9dc117661d12534
title: UserLogin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userlogin.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userlogin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2a3fdf1fe3f0d125ea63229d1530e659446724d5a44f7981a6f80853b87478d
products:
  - Salesforce Platform
---
# UserLogin

Represents the settings that affect a user’s ability to log into an organization. To access this object, you need the `UserPermissions.ManageUsers` permission.

## Version

Introduced in API version 29.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `update()`

## Fields

### IsFrozen

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Description:** If `true`, the user account associated with this object is [frozen](https://help.salesforce.com/s/articleView?id=platform.users_freeze.htm). If a user's account is frozen, they can't log in, but their account isn't deactivated.
- **Default value:** false

### IsPasswordLocked

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Description:** If `true`, the user account associated with this object is locked because of too many login failures. From the API, you can set this field to `false`, but not `true`.
- **Default value:** false

  **note:** If the Lockout effective period is set to Forever (must be reset by admin) in your org’s Password Policies Setup page, this field isn’t set to `false`.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the associated user account. This field can’t be updated.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

To query for all frozen users in your organization:

```
SELECT Id, UserId
FROM UserLogin
WHERE IsFrozen = true
```

To freeze or unfreeze multiple users, [use Data Loader](https://help.salesforce.com/s/articleView?id=000387522&type=1).

