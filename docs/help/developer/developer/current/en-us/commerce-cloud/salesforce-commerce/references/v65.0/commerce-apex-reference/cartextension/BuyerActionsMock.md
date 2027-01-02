---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25eaf55752e89bd4a6efd5d84c91acc851153186a7a2d6b7b84f24cbf67d2d95
title: CartExtension.BuyerActionsMock
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v65.0/commerce-apex-reference/cartextension/BuyerActionsMock.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BuyerActionsMock.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b4bec38fe495c167be44bafc72b2840b77c69abcd810cf53af49acfeba9ac1d
products:
  - B2B Commerce
---
# CartExtension.BuyerActionsMock

`ISTEST`

This Apex object is a mocked version of [CartExtension.BuyerActions](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BuyerActions.md) to be used in Apex tests.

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

#### `global override Boolean isRecalculationRequested()`

#### `global void setRecalculationRequested(Boolean value)`

#### `global override Boolean isEvaluateShippingRequested()`

#### `global void setEvaluateShippingRequested(Boolean value)`

#### `global override Boolean isEvaluateTaxesRequested()`

#### `global void setEvaluateTaxesRequested(Boolean value)`

---
