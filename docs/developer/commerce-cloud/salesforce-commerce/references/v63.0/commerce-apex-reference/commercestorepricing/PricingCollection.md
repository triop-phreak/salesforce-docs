---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac817958c9806830fd0a77ec560dcb08560728010552c6791d715a0a54a7bd31
title: commercestorepricing.PricingCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v63.0/commerce-apex-reference/commercestorepricing/PricingCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 981ffc752ae1b7a09417797a2b0012971d656c1abd4bf60938c8fbc35f5a36d2
products:
  - B2B Commerce
---
# commercestorepricing.PricingCollection

An Abstract class providing methods to access and manipulate a list of PricingObject.

## Methods

### `global size()`

Returns number of elements in the list

#### Returns

| Type    | Description                    |
| ------- | ------------------------------ |
| Integer | Number of elements in the list |

### `global isEmpty()`

Checks if there are elements in the list

#### Returns

| Type    | Description                                                |
| ------- | ---------------------------------------------------------- |
| Boolean | True if there are no elements in the list, false otherwise |

### `global equals(Object obj)`

Compares the argument with the underlying [commercestorepricing.PricingCollection](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingCollection.md) object and returns true if they are equal

### `global hashCode()`

Returns the hashCode for this pricingCollection object

---
