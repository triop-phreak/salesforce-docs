---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec1543a1593d60458d2cea4b6d76962b5c22ebee9e2878dbc5e4de351d337add
title: Class ProductOptionModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.ProductOptionModel.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 724b1eb1f97df825c9b990c12931237ee906dd3f8f659e6d4b54f2e13dad4a6b
products:
  - B2C Commerce
---

# Class ProductOptionModel

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.catalog.ProductOptionModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md)

This class represents the option model of a specific product and
for a specific currency. It provides accessor methods to the configured
options and the values of those options. It has also methods to set a
specific selection of option values.



## Property Summary

| Property | Description |
| --- | --- |
| [options](#options): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the collection of product options. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md#getoptionstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the product option for the specified ID. |
| [getOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md#getoptionvalueproductoption-string)([ProductOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOption.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the product option value object for the passed value id and in  the context of the passed option. |
| [getOptionValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md#getoptionvaluesproductoption)([ProductOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOption.md)) | Returns a collection of product option values for the  specified product option. |
| [getOptions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md#getoptions)() | Returns the collection of product options. |
| [getPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md#getpriceproductoptionvalue)([ProductOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionValue.md)) | Returns the effective price of the specified option value. |
| [getSelectedOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md#getselectedoptionvalueproductoption)([ProductOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOption.md)) | Returns the selected value for the specified product option. |
| [isSelectedOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md#isselectedoptionvalueproductoption-productoptionvalue)([ProductOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOption.md), [ProductOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionValue.md)) | Returns true if the specified option value is the one currently selected,  false otherwise. |
| [setSelectedOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md#setselectedoptionvalueproductoption-productoptionvalue)([ProductOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOption.md), [ProductOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionValue.md)) | Updates the selection of the specified option based on the specified value. |
| [url](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md#urlstring-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns a URL that can be used to select one or more option values. |
| [urlSelectOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md#urlselectoptionvaluestring-productoption-productoptionvalue)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [ProductOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOption.md), [ProductOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionValue.md)) | Returns an URL that can be used to select a specific value of a specific  option. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### options
- options: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the collection of product options.


---

## Method Details

### getOption(String)
- getOption(optionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [ProductOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOption.md)
  - : Returns the product option for the specified ID.

    **Parameters:**
    - optionID - the product option identifier.

    **Returns:**
    - the product option for the specified ID.


---

### getOptionValue(ProductOption, String)
- getOptionValue(option: [ProductOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOption.md), valueID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [ProductOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionValue.md)
  - : Returns the product option value object for the passed value id and in
      the context of the passed option.


    **Parameters:**
    - option - The option to get the specified value for.
    - valueID - The id of the value to retrieve

    **Returns:**
    - a value for the specified product option and value id


---

### getOptionValues(ProductOption)
- getOptionValues(option: [ProductOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOption.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection of product option values for the
      specified product option.


    **Parameters:**
    - option - the option for which we want to extract  the collection of product option values.

    **Returns:**
    - a collection of product option values for the
      specified product option.



---

### getOptions()
- getOptions(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the collection of product options.

    **Returns:**
    - Collection of Product Options.


---

### getPrice(ProductOptionValue)
- getPrice(optionValue: [ProductOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionValue.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the effective price of the specified option value.

    **Parameters:**
    - optionValue - the product option value to use.

    **Returns:**
    - the effective price of the specified option value.


---

### getSelectedOptionValue(ProductOption)
- getSelectedOptionValue(option: [ProductOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOption.md)): [ProductOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionValue.md)
  - : Returns the selected value for the specified product option. If no
      option values was set as selected option explicitly, the method
      returns the default option value for this option.


    **Parameters:**
    - option - The option to get the selected value for.

    **Returns:**
    - a selected value for the specified product option.


---

### isSelectedOptionValue(ProductOption, ProductOptionValue)
- isSelectedOptionValue(option: [ProductOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOption.md), value: [ProductOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionValue.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if the specified option value is the one currently selected,
      false otherwise.


    **Parameters:**
    - option - the product option.
    - value - the product option value.

    **Returns:**
    - true if the specified option value is the one currently selected,
      false otherwise.



---

### setSelectedOptionValue(ProductOption, ProductOptionValue)
- setSelectedOptionValue(option: [ProductOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOption.md), value: [ProductOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionValue.md)): void
  - : Updates the selection of the specified option based on the specified value.

    **Parameters:**
    - option - the option to update.
    - value - the value to use when updating the product option.


---

### url(String, Object...)
- url(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), varOptionAndValues: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns a URL that can be used to select one or more option values. The
      optional `varOptionAndValues` argument can be empty, or can
      contain one or more option / value pairs. This variable list must be even
      in length, with options and values alternating. If the list is odd in
      length, the last argument will be ignored. Options can be specified as
      instances of ProductOption, or String option ID. Values can be specified
      as instances of ProductOptionValue or as strings representing the value
      ID. If a parameter is invalid, then the parameter pair is not included in
      the generated URL. The returned URL will contain options and values
      already selected in the product option model, as well as options and
      values specified as method parameters. This includes option values
      explicitly selected and implicitly selected by default.


    **Parameters:**
    - action - The pipeline action, must not be null.
    - varOptionAndValues - Variable length list of options and values.

    **Returns:**
    - The constructed URL.


---

### urlSelectOptionValue(String, ProductOption, ProductOptionValue)
- urlSelectOptionValue(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), option: [ProductOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOption.md), value: [ProductOptionValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionValue.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns an URL that can be used to select a specific value of a specific
      option.


    **Parameters:**
    - action - the action to use.
    - option - the option to use when constructing the URL.
    - value - the value to use when constructing the URL.

    **Returns:**
    - The constructed URL as string.


---


