---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 141caaf4969136ca06ee7a3af1467d746befb9e632cce696117dd241f94ba08a
title: ProfileLayout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-profilelayout.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-profilelayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 036c95a7922d33042abd0744de0c7ec43267af8a7e2a58ec781f82843c5a515e
products:
  - Salesforce Platform
---
# ProfileLayout

Represents a profile layout.

## Version

Introduced in API version 32.0.

## Supported SOAP API Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `Query`

## Special Access Rules
- As of Summer ’20 and later, only users with the View Setup and Configuration permission can access this object.

## Fields

### LayoutId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The unique identifier for this layout.
- **Relationship name:** Layout
- **Relationship type:** relationship
- **Refers to:** [Layout](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-layout.html)

### ProfileId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The unique identifier for this profile.
- **Relationship name:** Profile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-profile.html)

### TableEnumOrId

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The enum (for example, Account) or ID of the object this field is on.

