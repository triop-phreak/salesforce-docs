---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a6c7e550f4f48da39a84d1e3654fb2fbae1af08a35fc098955957efb285cc34
title: UserAccessPolicyAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-useraccesspolicyaction.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-useraccesspolicyaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b35ab2d6651e787d26070b90c9356817de4794776e61a374f6521cc29d9705da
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

