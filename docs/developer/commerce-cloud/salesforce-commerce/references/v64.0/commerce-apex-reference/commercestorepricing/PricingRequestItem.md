---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b8bb2320f2a536df3acf16ffb144f5b772107277671d61bf70b8ebcb6226899
title: commercestorepricing.PricingRequestItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/commercestorepricing/PricingRequestItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingRequestItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e01acedbaa3f62c1b697f8dd9c3d1e1a393002e8c6b93e2e82b1f4f93ce6275d
products:
  - B2B Commerce
---
# commercestorepricing.PricingRequestItem

Represents an item with in the [commercestorepricing.PricingRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingRequest.md) encapsulating product related information.

## Constructors

### `global PricingRequestItem(String productId)`

Constructs a PricingRequestItem with the given product Id

---

## Methods

### `global getProductId()`

Returns the productId

#### Returns

| Type   | Description |
| ------ | ----------- |
| String | Product Id  |

### `global getPsmIDs()`

Returns list of psmIDs set for this PricingRequestItem

#### Returns

| Type            | Description               |
| --------------- | ------------------------- |
| PsmIDCollection | Product selling model Id. |

### `global removePsmID(String psmId)`

Removes a psmId from the list of psmIds

#### Parameters

| Param   | Description                            |
| ------- | -------------------------------------- |
| `psmId` | Product selling model Id to be removed |

### `global addPsmID(String psmId)`

Add a psmId to the list of psmIds

#### Parameters

| Param   | Description                     |
| ------- | ------------------------------- |
| `psmId` | Product selling model Id to add |

### `global equals(Object obj)`

Compares the argument with this PricingRequestItem object and returns true if they are equal

### `global hashCode()`

Returns hashCode for this PricingRequestItem object

---
