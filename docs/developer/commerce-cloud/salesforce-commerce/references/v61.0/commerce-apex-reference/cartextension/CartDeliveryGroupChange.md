---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5b1770181bb1d36b579b111c74ab196e92b43c0fdeedc63789794f3b95f5b79
title: CartExtension.CartDeliveryGroupChange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/cartextension/CartDeliveryGroupChange.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupChange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1986690afcec3916ec8bb0866001794c781208e4017ec85152aee4a27fef8d3
products:
  - B2B Commerce
---
# CartExtension.CartDeliveryGroupChange

Object that may contain data about a changed CartDeliveryGroup, that can be used to optimize the business logic in custom calculators.

## Constructors

### `global CartDeliveryGroupChange(OptionalCartDeliveryGroup optionalCartDeliveryGroup)`

Constructor for `CartDeliveryGroupChange` object to be used only in Apex unit test. All arguments are required.

#### Parameters

| Param                       | Description                              |
| --------------------------- | ---------------------------------------- |
| `OptionalCartDeliveryGroup` | Provides the changed cart delivery group |

---

## Methods

### `global OptionalCartDeliveryGroup getChangedDeliveryGroup()`

Get the changed DeliveryGroup

#### Returns

| Type                        | Description               |
| --------------------------- | ------------------------- |
| `OptionalCartDeliveryGroup` | OptionalCartDeliveryGroup |

---

## Classes

### Builder

Builds an instance of CartDeliveryGroupChange. This should only be used for Apex unit testing.

### Constructors

#### `global Builder()`

---

### Methods

#### `global Builder withChangedDeliveryGroup(OptionalCartDeliveryGroup optionalCartDeliveryGroup)`

#### `global CartDeliveryGroupChange build()`

---

---
