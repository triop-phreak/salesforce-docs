---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd6606fce29ad5af76235e32c75da4de87c30a4963471de19c32a42fd79450f1
title: UserProvAccountStaging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-userprovaccountstaging.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userprovaccountstaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f3831dddbf0e789d464c007f02fe7fa0dce913e37d514ca3d6cef93cd425c02
products:
  - Salesforce Platform
---
# UserProvAccountStaging

Temporarily stores user account information while a user completes the User Provisioning Wizard. This information that is stored in the UserProvAccount object when you click the button to collect and analyze accounts on the target system.

User provisioning links a Salesforce user account with an account in a third-party (target) system. To configure user provisioning, you use a User Provisioning Wizard that guides you through the setup process. As you enter values about account details in the wizard, these values are stored in this object until you click the button to collect and analyze accounts on the target system. The general user provisioning configuration details are stored in the UserProvisioningConfig object.

## Version

Introduced in API version 33.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ConnectedAppId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The 15 character connected app ID.

This is a relationship field.
- **Relationship name:** ConnectedApp
- **Relationship type:** relationship
- **Refers to:** [ConnectedApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-connectedapplication.html)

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

### LinkState

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The state of the current connection between the user account in the Salesforce organization and the associated user account in the target system.
- **Possible values:**
  - **linked** — linked — a user account matches one in the target system.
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

## Usage

When committing fields from a UserProvAccountStaging to a UserProvAccount object, Salesforce looks up the UserProvAccount record where `UserProvAccountStaging.ExternalUserId = UserProvAccount.ExternalUserId`.

- If an `ExternalUserId` doesn't match an existing account, Salesforce creates a UserProvAccount record based on the UserProvAccountStaging record.
- If an `ExternalUserId` matches, then Salesforce checks the `UserProvAccount.isKnownLink` value, and does the following.
  - If `UserProvAccount.IsKnownLink = true`, Salesforce copies the UserProvAccountStaging values to the UserProvAccount object, except for the `ExternalUserId` and `LinkState` values.
  - If `UserProvAccount.IsKnownLink = false`, Salesforce copies all of the UserProvAccountStaging values to the UserProvAccount object.

