---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93b1e055238d95823ece2f58766c4612240dcb5dc1b17ebb6ae3f49496f46b3e
title: SalesChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-saleschannel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-saleschannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e68a3b704836d73d50fa2ed35a984421b071c9cacaf8bbaccfc5cdc7fab22e4d
products:
  - Salesforce Platform
---
# SalesChannel

Represents the origin of an order. For example, a web storefront, physical store, marketplace, or mobile app. If you integrate Salesforce Order Management with Salesforce B2C Commerce, set up a SalesChannel corresponding to each Site in your B2C Commerce implementation.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the SalesChannel.

### ExternalChannelNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** External system identifier for the SalesChannel.

### OrderManagementBillingType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### SalesChannelName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the SalesChannel.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Type of the SalesChannel. Each Type corresponds to one Type Category. You can customize the Type picklist to represent your business processes, but the Type Category picklist is fixed because some order processing is based on those values. If you customize the Type picklist, include at least one value for each Type Category.

Default values are:
- **Possible values:**
  - **B2B** — B2B
  - **B2C** — B2C
  - **Other** — Other

### TypeCategory

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 53.0
- **Description:** Type Category of the SalesChannel. Each Type Category corresponds to one or more Types. This field isn’t visible in the UI.
- **Possible values:**
  - **B2B** — B2B
  - **B2C** — B2C
  - **Other** — Other

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SalesChannelChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [SalesChannelShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md): Introduced in API version 66.0.

