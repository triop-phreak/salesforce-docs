---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c3dcf5524f0aef27411a053b081ff42938e90ce5affcf1dd63d8164ad9150c7
title: UserProvAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-userprovaccount.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userprovaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e97a69abebd02f5a1b7ecf6b275ac73ee1e89c5c2641efa1857d6bec2b6315c
products:
  - Salesforce Platform
---
# UserProvAccount

Represents information that links a Salesforce user account with an account in a third-party (target) system, such as Google, for users of connected apps with Salesforce user provisioning enabled.

## Version

Introduced in API version 33.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ConnectedAppId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The 15 character application ID.

This is a relationship field.
- **Relationship name:** ConnectedApp
- **Relationship type:** relationship
- **Refers to:** [ConnectedApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-connectedapplication.html)

### DeletedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the associated user account in the target system was deleted. This value is automatically updated during the provisioning and reconciling processes.

### ExternalEmail

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The email address as stored in the target system for the associated user account.

### ExternalFirstName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The first name as stored in the target system for the associated user account.

### ExternalLastName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The last name as stored in the target system for the associated user account.

### ExternalUserId

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The unique identifier for the user as stored in the target system.

### ExternalUsername

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The username as stored in the target system for the associated user account.

### IsKnownLink

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 34.0
- **Description:** Setting the `IsKnownLink` value to `true` implies the administrator or another user is managing the relationship between the Salesforce user account and the third-party user account, manually. This field helps Salesforce coordinate updates between the UserProvAccountStaging object and the UserProvAccount object while committing staged accounts. Typically, for a matching user account (the same `ExternalUserId` for both objects), Salesforce copies the values from the UserProvAccountStaging object to the UserProvAccount object.

However, if Salesforce encounters a UserProvAccountStaging object with a matching `ExternalUserId` but different `LinkState` and `SalesforceUserId` values during this process, Salesforce checks the UserProvAccount `IsKnownLink` value. If the `IsKnownLink`value is `true`, Salesforce doesn’t copy the `LinkState` and `SalesforceUserId` values from the UserProvAccountStaging object to the UserProvAccount object (all other values are copied).

The default is `false`, meaning Salesforce manages the account relationship.
- **Default value:** false

### LinkState

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The state of the current connection between the user account in the Salesforce organization and the associated user account in the target system.
- **Possible values:**
  - **linked** — linked — changes to the account in the Salesforce organization are queued to be updated for the associated user account in the target system.
  - **duplicate** — duplicate — an associated account in the target system exists.
  - **orphaned** — orphaned — no associated account exists in the target system.
  - **ignored** — ignored — changes to the account in the Salesforce organization have no effect on the associated user account in the target system.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The unique name for this object.

### SalesforceUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user ID for the user account in the Salesforce organization that is associated with the user account in the target system.

This is a relationship field.
- **Relationship name:** SalesforceUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the account in the target system.
- **Possible values:**
  - **Active** — Active
  - **Deactivated** — Deactivated
  - **Deleted** — Deleted

