---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc931e93c2f81d15b7896c8ea82a838d2653a267e62da3e9d31e4fd41d1d99b9
title: CartExtension.BuyerActionsMock
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/cartextension/BuyerActionsMock.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BuyerActionsMock.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2208b27a89cf81b5cfcaa1044f416dd78eafce5e2c944ddcb5e2390d2a79131
products:
  - B2B Commerce
---
# CartExtension.BuyerActionsMock

`ISTEST`

This Apex object is a mocked version of [CartExtension.BuyerActions](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BuyerActions.md) to be used in Apex tests.

&gt;
BuyerActionsMock

## Constructors

### `global BuyerActionsMock(Cart cart)`

For test context only

---

## Methods

### Getters and setters for each action defined in BuyerActions.

#### `global override Boolean isCheckoutStarted()`

#### `global void setCheckoutStarted(Boolean value)`

#### `global override Boolean isDeliveryMethodSelected()`

#### `global void setDeliveryMethodSelected(Boolean value)`

#### `global override Boolean isDeliveryGroupChanged()`

#### `global void setDeliveryGroupChanged(Boolean value)`

#### `global override Boolean isCartItemChanged()`

#### `global void setCartItemChanged(Boolean value)`

#### `global override Boolean isCouponChanged()`

#### `global void setCouponChanged(Boolean value)`

---
