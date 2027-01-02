---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6a0ed434c21d5c349eb219dd2227d01f73329fefb34b9931ece199a2ec0b719
title: TrialMaster
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-trialmaster.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-trialmaster.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7cb3f0e114fdf029dec6b4fe5476d19c75b7f30df6af7d2362596f3df718b5ba
products:
  - Salesforce Platform
---
# TrialMaster

## Version

Introduced in API version 22.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

### EmailBrandId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** EmailBrand
- **Relationship type:** relationship
- **Refers to:** EmailBrand

### Name

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the Trial Master.

### TmOrganizationId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** TmOrganization
- **Relationship type:** relationship
- **Refers to:** AllOrganization

### TmUserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** TmUserId
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

