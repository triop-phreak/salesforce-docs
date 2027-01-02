---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2feed75fe78ac92d6ad3198f2e4b6325baf0bc260dedc4e7ea943aabddd4589
title: ApptBundlePolicySvcTerr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apptbundlepolicysvcterr.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepolicysvcterr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a67ab95ee26acbd09ff9835337af80954c0a4934e3d55e5bbb73da478cac4b1
products:
  - Salesforce Platform
---

# ApptBundlePolicySvcTerr

Represents a link between the BundlePolicy and the ServiceTerritory.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - Field Service must be enabled.
- Bundling must be enabled in the Field Service Settings.
- The Field Service Admin, Field Service Bundle for Dispatcher, and Field Service Integration permission sets must be enabled.

## Fields

### BundlePolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the parent bundle policy.

This is a relationship field.
- **Relationship name:** BundlePolicy
- **Relationship type:** masterdetail
- **Refers to:** [ApptBundlePolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepolicy.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the appointment bundle service territory.

### ServiceTerritoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the service territory.

This is a relationship field.
- **Relationship name:** ServiceTerritory
- **Relationship type:** relationship
- **Refers to:** [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ApptBundlePolicySvcTerrFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

