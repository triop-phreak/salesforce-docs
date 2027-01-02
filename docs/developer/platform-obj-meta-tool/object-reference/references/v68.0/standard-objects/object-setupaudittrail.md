---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c221f3ab38f04b2263424c57154f68c1627daa57a472dfc05f795c60e45d3f9c
title: SetupAuditTrail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-setupaudittrail.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-setupaudittrail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 581f4c3426b1a2638eb5b19ab82ae2c07366fa3926b38b1169d19f0c06b28759
products:
  - Salesforce Platform
---
# SetupAuditTrail

Represents changes you or other admins made in your org’s Setup area for at least the last 180 days.

**note:** SetupAuditTrail is not a supported standard controller. Using SetupAuditTrail as a standard controller in a Visualforce page results in an error.

**note:** You can use SOQL joins to get the information you need more quickly. For example, running `SELECT CreatedBy.Name FROM SetupAuditTrail LIMIT 10` returns the first and last names of the last 10 people to make changes in Setup.

## Version

Introduced in API version 15.0.

## Supported Calls

`query()`, `retrieve()`, `count()`, `SELECT count(Id) FROM SetupAuditTrail`

## Fields

### Action

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The category of the change made in Setup. For example, a value of `PermSetCreate` indicates that an administrator created a permission set. The `Display` field contains more specific information.

### AiAgent

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### CreatedByContext

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 45.0
- **Description:** The context under which the Setup change was made. For example, if Einstein uses cloud-to-cloud services to make a change in Setup, the value of this field is `Einstein`.

### CreatedByIssuer

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 45.0
- **Description:** Reserved for future use.

### DelegateUser

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 35.0
- **Description:** The Login-As user who executed the action in Setup. If a Login-As user didn’t perform the action, this field is blank.

### Display

- **Type:** string
- **Properties:** Nillable, Sort
- **Description:** The full description of changes made in Setup. For example, if the `Action` field has a value of `PermSetCreate`, the `Display` field has a value like “Created permission set MAD: with user license Salesforce.”

### ResponsibleNamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 40.0

### Section

- **Type:** string
- **Properties:** Group, Nillable, Sort
- **Description:** The section in the Setup menu where the action occurred. For example, Manage Users or Company Profile.

