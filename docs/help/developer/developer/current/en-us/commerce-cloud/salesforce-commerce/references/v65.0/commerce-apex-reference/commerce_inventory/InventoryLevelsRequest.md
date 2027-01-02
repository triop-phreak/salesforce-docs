---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad259ae513e839c70e6e150440cca9616f0519312e051d5418bac2f0a28f5581
title: commerce_inventory.InventoryLevelsRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v65.0/commerce-apex-reference/commerce_inventory/InventoryLevelsRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/InventoryLevelsRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38dbc7f092b816b5bbfc61463bb2dd102902400e62fad084af26656158ac8e69
products:
  - B2B Commerce
---
# commerce_inventory.InventoryLevelsRequest

## Constructors

### `global InventoryLevelsRequest(String inventoryLocationSourceType, Set<InventoryLevelsItemRequest> inventoryLevelsItemRequests)`

Constructor for InventoryLevelsRequest.

#### Parameters

| Param | Description                                                       |
| ----- | ----------------------------------------------------------------- |
| `Set` | <InventoryLevelsItemRequest> - set of InventoryLevelsItemRequest. |

---

## Methods

### `global Set<InventoryLevelsItemRequest> getItemInventoryLevelRequests()`

Gets item inventory level requests.

#### Returns

| Type                              | Description                   |
| --------------------------------- | ----------------------------- |
| `Set<InventoryLevelsItemRequest>` | item inventory level requests |

### `global String getInventoryLocationSourceType()`

Gets inventory location source type.

#### Returns

| Type     | Description                    |
| -------- | ------------------------------ |
| `String` | inventory location source type |

---
