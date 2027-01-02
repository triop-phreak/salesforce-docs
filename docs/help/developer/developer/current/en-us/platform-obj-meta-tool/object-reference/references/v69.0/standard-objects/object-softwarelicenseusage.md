---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7bfeed782126e4897763ca77c4de47f45c4013ba8944c9cc73c17efc541be14
title: SoftwareLicenseUsage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-softwarelicenseusage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-softwarelicenseusage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e3e491ea0a3a1828f0d9b30a2f72dfc0efb6faa50937ae6a9700131df2f0e59
products:
  - Salesforce Platform
---
# SoftwareLicenseUsage

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AllocatedDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### AllocatedToId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** AllocatedTo
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), [Employee2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-employee2.html), [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), ConfigurationItem

### DiscoveredCiId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** DiscoveredCi
- **Relationship type:** relationship
- **Refers to:** ConfigurationItem

### DiscoverySource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### ExternalIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

### LastUsedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### LicenseKey

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Software License Usage.

### RevokedDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### SoftwareLicenseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** SoftwareLicense
- **Relationship type:** masterdetail
- **Refers to:** [SoftwareLicense](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-softwarelicense.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SoftwareLicenseUsageHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [SoftwareLicenseUsageFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

