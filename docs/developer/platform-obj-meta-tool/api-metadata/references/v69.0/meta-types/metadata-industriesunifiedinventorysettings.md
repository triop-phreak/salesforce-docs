---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c683ed483d00bfe8c9202985ef19dbd01d5243d90e082e4eb9b170a90ec5729f
title: IndustriesUnifiedInventorySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-industriesunifiedinventorysettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-industriesunifiedinventorysettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 036e8bf7ddd495e3b5f8b9489d6276c3fede8d0dad2ff8634fa7e18b37c273bb
products:
  - Salesforce Platform
---

# IndustriesUnifiedInventorySettings

Represents the settings for Industries Unified Inventory.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

IndustriesUnifiedInventorySettings components have the suffix `IndustriesUnifiedInventory.settings ` and are stored in the `settings` folder.

## Version

Introduced in API version 64.0.

## Fields

### enableBatchManagement

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the batch-based inventory management features are enabled (`true`) or not (`false`). Within Life Sciences Cloud, this is a core component of the Unified Inventory Extension Entities, supporting Sample Inventory use cases. When enabled, it provides access to the entities ProductionBatch, ProductBatchItem, and InventoryCntProdtBatchItem.

### enableInventoryCount

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Inventory Count is enabled (`true`) or not (`false`). The Inventory Count provides the ability to manage inventory count processes by planning inventory counts, counting inventory at designated locations, and tracking count results.

### enableProductInventoryOperations

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Product Inventory Operations that provides the capabilities to perform various actions related to managing product inventory is enabled (`true`) or not (`false`).

## Declarative Metadata Sample Definition

The following is an example of an IndustriesUnifiedInventorySettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesUnifiedInventorySettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableBatchManagement>true</enableBatchManagement>
    <enableInventoryCount>true</enableInventoryCount>
    <enableProductInventoryOperations>true</enableProductInventoryOperations>
</IndustriesUnifiedInventorySettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>IndustriesUnifiedInventory</members>
        <name>Settings</name>
    </types>
    <version>64.0</version>
</Package>
```

