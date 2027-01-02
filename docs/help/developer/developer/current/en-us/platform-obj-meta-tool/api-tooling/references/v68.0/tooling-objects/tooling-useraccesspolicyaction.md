---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8156786dae5a20827f1334b9905599ebeab6e7b9c55dc38fe924f793eadbbf58
title: UserAccessPolicyAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-useraccesspolicyaction.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-useraccesspolicyaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5353623d037c47d5d623b28a148eec60e4dfabd0700eec072e1ee73f531b47ac
products:
  - Salesforce Platform
---
# UserAccessPolicyAction

Represents an action applied by the user access policy.

## Version

Introduced in API version 56.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- To create or modify user access policies, users must have the Manage User Access Policies permission.

## Fields

### Action

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates whether the user access policy grants access to or removes access from the target access mechanism.
- **Possible values:**
  - **Grant** — Grant
  - **Revoke** — Revoke

### TargetId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the access mechanism that the user access policy applies.

This field is a polymorphic relationship field.
- **Relationship name:** Target
- **Relationship type:** polymorphic
- **Refers to:** [PermissionSet](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-permissionset.html), PermissionSetLicense, [PermissionSetGroup](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-permissionsetgroup.html), PackageLicense, [Group](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-group.html), Queue

### UserAccessPolicyId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** UserAccessPolicy
- **Relationship type:** masterdetail
- **Refers to:** [UserAccessPolicy](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-useraccesspolicy.html)

## Usage

For more information, see [User Access Policies](https://help.salesforce.com/s/articleView?id=platform.perm_user_access_policies.htm&type=5) in Salesforce Help.

