---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9730d34fad5eda40ce67a333355d1fa99297436015bb0ac9dcdaf2bf0a37f19b
title: abstract CartExtension.InventoryCartCalculator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/cartextension/InventoryCartCalculator.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/InventoryCartCalculator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6983e5ffdacbaeffae523325474306d5b57489f18d0aeb1d7a796a7f910dfb5d
products:
  - B2B Commerce
---
# abstract CartExtension.InventoryCartCalculator

Access inventory availability levels for items in the cart.

## Constructors

### `global InventoryCartCalculator()`

### `global InventoryCartCalculator(CartExtension mockExecutor)`

---

## Methods

### `global virtual override void calculate(CartCalculateCalculatorRequest request)`

Gets inventory availability levels from Omnichannel Inventory if no other default inventory provider is set.

#### Parameters

| Param                            | Description                                       |
| -------------------------------- | ------------------------------------------------- |
| `CartCalculateCalculatorRequest` | The `CartCalculateCalculatorRequest` to act upon. |

---
