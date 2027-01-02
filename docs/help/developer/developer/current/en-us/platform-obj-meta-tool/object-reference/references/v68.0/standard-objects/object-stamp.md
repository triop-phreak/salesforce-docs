---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c3a99001c5810261d6535d4c319abb740c132c068d86cbeb76a8127fe0a6b7c
title: Stamp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-stamp.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-stamp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 176932f7d392fd69a1284a51233420543895384e86675f8ba3f21b8e1cd96eb9
products:
  - Salesforce Platform
---
# Stamp

Represents a User Specialty.

Create User Specialty labels. Specialties can be any term you want, up to 50 characters, including spaces and underscores.

## Version

Introduced in API version 39.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Use this field to describe what the user specialty means and how it applies to a user. You have a 255 character maximum including spaces and underscores.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The User Specialty label that appears under the user’s profile picture. You can create any label you want as long as it’s within the 50 character maximum, including spaces and underscores.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The id of the org or network.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html), [Organization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-organization.html)

