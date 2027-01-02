---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df03098dbcfbb1bafb28f0228adb8df989c332ac8f6376e27801ba12ccd99d2e
title: CartExtension.CartValidationOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/cartextension/CartValidationOutput.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartValidationOutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad8a62c7a1061e577c24f96e2c99d727e303c991cdc538978843b0ef1d685224
products:
  - B2B Commerce
---
# CartExtension.CartValidationOutput

This Apex object represents an in-memory `CartValidationOutput` record and its relationships with other records. All formula and roll-up summary standard fields are updated at runtime. By default, the UI renders `CartValidationOutput` messages if the value of `level` is `error` and the value of `type` is `Inventory`, `Pricing`, `Promotions`, or `Entitlement`.
<br />Loading and saving this object is not possible in Apex but is done by Salesforce.
<br />See [Object Reference: CartValidationOutput](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartvalidationoutput.htm)

## Constructors

### `global CartValidationOutput(CartValidationOutputTypeEnum type, CartValidationOutputLevelEnum level)`

Constructor for `CartValidationOutput` object. All arguments are required. The `WebCart.Id` will be saved in `CartValidationOutput.RelatedEntityId`.

#### Parameters

| Param   | Description                                     |
| ------- | ----------------------------------------------- |
| `type`  | Initial value for `CartValidationOutput.Type`.  |
| `level` | Initial value for `CartValidationOutput.Level`. |

### `global CartValidationOutput(CartValidationOutputTypeEnum type, CartValidationOutputLevelEnum level, CartDeliveryGroup cartDeliveryGroup)`

Constructor for `CartValidationOutput` object. All arguments are required.

#### Parameters

| Param               | Description                                                                                                                                                      |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`              | Initial value for `CartValidationOutput.Type`.                                                                                                                   |
| `level`             | Initial value for `CartValidationOutput.Level`.                                                                                                                  |
| `cartDeliveryGroup` | Initial [CartExtension.CartDeliveryGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroup.md) object related to this object. Its ID will be saved in `CartValidationOutput.RelatedEntityId`. |

### `global CartValidationOutput(CartValidationOutputTypeEnum type, CartValidationOutputLevelEnum level, CartItem cartItem)`

Constructor for `CartValidationOutput` object. All arguments are required.

#### Parameters

| Param      | Description                                                                                                                                    |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`     | Initial value for `CartValidationOutput.Type`.                                                                                                 |
| `level`    | Initial value for `CartValidationOutput.Level`.                                                                                                |
| `cartItem` | Initial [CartExtension.CartItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItem.md) object related to this object. Its ID will be saved in `CartValidationOutput.RelatedEntityId`. |

### `global CartValidationOutput(CartValidationOutputTypeEnum type, CartValidationOutputLevelEnum level, CartTax cartTax)`

Constructor for `CartValidationOutput` object. All arguments are required.

#### Parameters

| Param     | Description                                                                                                                                  |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`    | Initial value for `CartValidationOutput.Type`.                                                                                               |
| `level`   | Initial value for `CartValidationOutput.Level`.                                                                                              |
| `cartTax` | Initial [CartExtension.CartTax](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartTax.md) object related to this object. Its ID will be saved in `CartValidationOutput.RelatedEntityId`. |

---

## Methods

### `global CartValidationOutputTypeEnum getType()`

Get `CartValidationOutput.Type`.

#### Returns

| Type                           | Description                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------- |
| `CartValidationOutputTypeEnum` | [CartExtension.CartValidationOutputTypeEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartValidationOutputTypeEnum.md) |

### `global CartValidationOutputLevelEnum getLevel()`

Get `CartValidationOutput.Level`.

#### Returns

| Type                            | Description                                                                       |
| ------------------------------- | --------------------------------------------------------------------------------- |
| `CartValidationOutputLevelEnum` | [CartExtension.CartValidationOutputLevelEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartValidationOutputLevelEnum.md) |

### `global void setType(CartValidationOutputTypeEnum type)`

Set `CartValidationOutput.Type`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void setLevel(CartValidationOutputLevelEnum type)`

Set `CartValidationOutput.Level`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getMessage()`

Get `CartValidationOutput.Message`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setMessage(String value)`

Set `CartValidationOutput.Message`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean isDismissed()`

Get `CartValidationOutput.IsDismissed`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global void setDismissed(Boolean value)`

Get `CartValidationOutput.IsDismissed`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getRelatedEntityId()`

Get `CartValidationOutput.RelatedEntityId`.

#### Returns

| Type | Description                                                                                                                                                                           |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ID` | ID of related entity. Can be "null" if related entity for this CartValidationOutput has been created during processing of the current request and has not been saved into the DB yet. |

### `global ID getId()`

Get `Id`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global Datetime getCreatedDate()`

Get `System Field CreatedDate`.

#### Returns

| Type       | Description |
| ---------- | ----------- |
| `Datetime` |             |

### `global Datetime getLastModifiedDate()`

Get `System Field LastModifiedDate`.

#### Returns

| Type       | Description |
| ---------- | ----------- |
| `Datetime` |             |

### `global ID getCreatedById()`

Get `System Field CreatedById`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global ID getLastModifiedById()`

Get `System Field LastModifiedById`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global Object getCustomField(String fieldName)`

Get value of the given custom field (needs to be api name)

#### Returns

| Type     | Description |
| -------- | ----------- |
| `Object` |             |

### `global void setCustomField(String fieldName, Object fieldValue)`

Set the value of the given custom field (needs to be api name)

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `public Boolean equals(Object obj)`

### `public Integer hashCode()`

---
