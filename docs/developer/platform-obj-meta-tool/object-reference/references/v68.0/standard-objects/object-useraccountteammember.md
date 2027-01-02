---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a52c52c36fdc85f9999ba37ec6bab21287ba211c6d9d2a8e0013191fe24f6fe
title: UserAccountTeamMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-useraccountteammember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-useraccountteammember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd8bb4b047d1e977812537ba9c0d5eeef444b0514fb0d53d11f2219b0127d202
products:
  - Salesforce Platform
---
# UserAccountTeamMember

Represents a User on the default account team of another User.

See also OpportunityTeamMember, which represents a User on the opportunity team of an Opportunity

## Version

Introduced in API version 8.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Customer Portal and Chatter Free users can't access this object.

## Fields

### AccountAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. For Account records that the user has added to his or her default account team, the level of access the account team member has. .

This field must be set to an access level that is higher than the organization’s default access level for accounts.
- **Possible values:**
  - **Read** — Read
  - **Edit** — Edit

### CaseAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Level of access that the account team member has to Case records related to the account.

This field must be set to an access level that is higher than the organization's default access level for cases.
- **Possible values:**
  - **None** — None
  - **Read** — Read
  - **Edit** — Edit

### ContactAccessLevel

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 10.0
- **Description:** Required. ForContact records related to the account, the level of access that the account team member has.

This field must be set to an access level that is higher than the organization's default access level for contacts. When `DefaultContactAccess` is set to `Controlled by Parent`, you can’t create or update this field.
- **Possible values:**
  - **None** — None
  - **Read** — Read
  - **Edit** — Edit

### OpportunityAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Level of access that the team member has to Opportunity records related to the account.

This field must be set to an access level that is higher than the organization’s default access level for opportunities.
- **Possible values:**
  - **None** — None
  - **Read** — Read
  - **Edit** — Edit

### TeamMemberRole

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Role that the team member has on opportunities for which the user has added his or her default account team. The valid values are set by the organization’s administrator in the Account Team Roles picklist. Label is **Team Role**.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the User who is a member of the default account team. This field cannot be updated.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

This object is available only in organizations that have enabled the account teams functionality, which can be done using the user interface.

If you attempt to create a record that matches an existing record, the create call updates any modified fields and returns the existing record.

You can set up a User record so the default account team includes the others who typically work with them on accounts.

