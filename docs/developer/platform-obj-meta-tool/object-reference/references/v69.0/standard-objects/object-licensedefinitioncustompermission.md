---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fac5eb138a6bae4d10637d20fc5f5c4361c7ddd29caff7bbd50fcde51de6b12
title: LicenseDefinitionCustomPermission
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-licensedefinitioncustompermission.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-licensedefinitioncustompermission.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dac435eabcb95698ac2d6dd1a6e8353f5e35fc41193d8c82cb327558bdb06e5c
products:
  - Salesforce Platform
---
# LicenseDefinitionCustomPermission

Represents a licensed custom permission that controls access to a license's features when included in a custom permission set license definition.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### LicenseDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the custom permission set license definition that contains the licensed custom permission.

This is a relationship field.
- **Relationship name:** LicenseDefinition
- **Relationship type:** relationship
- **Refers to:** [PermissionSetLicenseDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionsetlicensedefinition.html)

### LicensedCustomPermissionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the licensed custom permission that you're including in the permission set license definition. On the [CustomPermission](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-custompermission.md) object, the `isLicensed` field must equal true.

This is a relationship field.
- **Relationship name:** LicensedCustomPermission
- **Relationship type:** relationship
- **Refers to:** [CustomPermission](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-custompermission.html)

