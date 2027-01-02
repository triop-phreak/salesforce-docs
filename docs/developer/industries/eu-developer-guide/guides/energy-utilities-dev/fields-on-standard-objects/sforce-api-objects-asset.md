---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cba0b647bc90be710113fed998a9a82036d6b081eae7c558989697aadb78d539
title: Asset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/fields-on-standard-objects/sforce-api-objects-asset.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-asset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21eb639c6b6001b85974a216deada67e2656758bee31e673afe343cfd319f245
products:
  - Energy and Utilities
---

# Asset

Each row represents an item of commercial value, such as a product sold by your company or a competitor, that a customer has purchased. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

### BillingAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The billing profile associated with the asset.

This field is a relationship field.

- **Relationship Name**: BillingAccount
- **Refers To**: BillingAccount

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[AssetChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.html):** Change events are available for the object.

**See Also**

- [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)
