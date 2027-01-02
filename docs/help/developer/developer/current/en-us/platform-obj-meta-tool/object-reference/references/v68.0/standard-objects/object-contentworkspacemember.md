---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28750a5b4bd2dd0c3b129271b6df2888a8916db02ab745d33779a55adfd1f669
title: ContentWorkspaceMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contentworkspacemember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentworkspacemember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe577e4b41979c44684ad1789d8a2d64df17ed10c04f3535503ad3c84fb5bb6f
products:
  - Salesforce Platform
---
# ContentWorkspaceMember

Represents a member of a content library.

Manage library membership from the API.

## Version

Introduced in API version 40.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- A user can create/update/delete memberships if they have the Manage Salesforce CRM Content admin perm or the Manage Library permission for the library concerned.

## Fields

### ContentWorkspaceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the library.

This is a relationship field.
- **Relationship name:** ContentWorkspace
- **Relationship type:** relationship
- **Refers to:** [ContentWorkspace](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentworkspace.html)

### ContentWorkspacePermissionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The id of the library permission or role.

This is a relationship field.
- **Relationship name:** ContentWorkspacePermission
- **Relationship type:** relationship
- **Refers to:** [ContentWorkspacePermission](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentworkspacepermission.html)

### MemberId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the library member (the member is either a user or a group).

This is a polymorphic relationship field.
- **Relationship name:** Member
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### MemberType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 40.0
- **Description:** The type of library member. Valid values are:

- G - Group
- U - User
- **Possible values:**
  - **G** — G
  - **U** — U

## Usage

Use this object to create, update, or delete members from a library.

