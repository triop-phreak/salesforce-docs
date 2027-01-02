---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbf3f3f5d97a2743d90642f0bf32e82dada05ecb0d81e46126cc6804990bb664
title: OrgDeleteRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-orgdeleterequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orgdeleterequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5df055c6525624b121eff43ab7e436854ce609c16fb3d4d7745d8619b638190b
products:
  - Salesforce Platform
---
# OrgDeleteRequest

Represents a request to delete a developer edition (DE) org.

## Version

Introduced in API version 42.0.

It is available only in Developer and Database.com editions.

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated ID of this OrgDeleteRequest object.

### RequestType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Specifies whether you want to deactivate or reactivate the org. When you deactivate an org, you have 30 days to change your mind and reactivate it. After 30 days, the org is locked, and you must contact Salesforce Customer Support to reactivate it. After 60 days, the org is permanently deleted from Salesforce servers.

Valid values:
- **Possible values:**
  - **Deactivate** — Deactivate
  - **Reactivate** — Reactivate

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrgDeleteRequestOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [OrgDeleteRequestShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

