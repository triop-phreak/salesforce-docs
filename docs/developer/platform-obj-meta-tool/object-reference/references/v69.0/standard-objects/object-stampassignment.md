---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1106a3772c1ba952de084a184a593b313b823b3cc4acdcbf6338b7133fe1f38
title: StampAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-stampassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-stampassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99179d40a0e706baa8080232219bab26f00280d570cccec815f7df2fb57a68e0
products:
  - Salesforce Platform
---
# StampAssignment

Represents assignment of a User Specialty to a user.

Assign a User Specialty to users. This label appears beneath their profile photo.

## Version

Introduced in API version 39.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### StampId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique id generated when creating a user specialty.

This is a relationship field.
- **Relationship name:** Stamp
- **Relationship type:** relationship
- **Refers to:** [Stamp](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-stamp.html)

### SubjectId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The id for the user getting the User Specialty label.

This is a relationship field.
- **Relationship name:** Subject
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

