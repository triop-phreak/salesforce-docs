---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9a1f034e83c778db2db16b862318e6b4b22d4ca0e5c5bf04019bddf615cdbee
title: UserAccessPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-useraccesspolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-useraccesspolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 050cf56d6b81f6b37ef3d10e33b59a4af33e1666df92978f5aa1b4b1099784c5
products:
  - Salesforce Platform
---
# UserAccessPolicy

Represents a user access policy.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 56.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- To create or modify user access policies, users must have the Manage User Access Policies permission.

## Fields

### BooleanFilter

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The logic that determines how your user criteria filters are applied in the user access policy.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the user access policy.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name for the user access policy.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the user access policy.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label for the user access policy. In the UI, this field is Label.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values:

- In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
- In organizations that are not Developer Edition organizations, `NamespacePrefix` is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

### Order

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Indicates the order for which active policy is applied when a user meets the criteria for multiple policies. Must be an integer from 0 to 10,000. Only the active policy with the lowest `Order` value is applied. This field is required only if the `Status` field is set to `Active`.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The status of the user access policy.

The default value is `Design`.
- **Possible values:**
  - **Active** — Active
  - **Completed** — Completed
  - **Design** — Design (default)
  - **Failed** — Failed
  - **Migrate** — Migrate
  - **Testing** — Testing
  - **Updating** — Updating
- **Default value:** Design

### TriggerType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of user record trigger for which this user access policy runs.
- **Possible values:**
  - **Create** — Create — The user access policy runs when a user who matches the policy criteria is created.
  - **CreateAndUpdate** — CreateAndUpdate — The user access policy runs when a user who matches the policy criteria is either created or updated.
  - **Update** — Update — The user access policy runs when a user who matches the policy criteria is updated.

## Usage

For more information, see [User Access Policies](https://help.salesforce.com/s/articleView?id=platform.perm_user_access_policies.htm&type=5) in Salesforce Help.

