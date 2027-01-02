---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf68c803e93ae41db4f52c93f768e95c322d8ed393890edd871d2411a42c6b52
title: ProfileLayout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-profilelayout.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-profilelayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e31f6dc2db82806b2797d38595a216687237642f4427563df41031a8e5d658c4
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

