---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72bd6e29951ffcdafa21e5a2c4d5970a2ec20121ee590a31c40d3b964b8f9476
title: CustomTaxAttributesResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercetax/customtaxattributesresponse/apex-class-commercetax-customtaxattributesresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-customtaxattributesresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67cb0d1528b4e891fb7213780afbde79f4caf22357be7037cd6ec673d451d419
products:
  - Salesforce Platform
---

# CustomTaxAttributesResponse Class

Sets additional data or custom attributes in the tax response.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)

-   **[CustomTaxAttributesResponse Constructors](#customtaxattributesresponse-constructors)**  


    Learn more about the available constructors with the `CustomTaxAttributesResponse` class.

-   **[CustomTaxAttributesResponse Methods](#customtaxattributesresponse-methods)**  


    Learn more about the available methods with the `CustomTaxAttributesResponse` class.


## CustomTaxAttributesResponse Constructors

Learn more about the available constructors with the `CustomTaxAttributesResponse` class.

The `CustomTaxAttributesResponse` class includes these constructors.

-   **[CustomTaxAttributesResponse()](#customtaxattributesresponse)**  


    Constructor to set additional data or custom attributes in the tax response.


### `CustomTaxAttributesResponse()`

Constructor to set additional data or custom attributes in the tax response.

#### Signature

`global CustomTaxAttributesResponse()`

## CustomTaxAttributesResponse Methods

Learn more about the available methods with the `CustomTaxAttributesResponse` class.

The `CustomTaxAttributesResponse` class includes these methods.

-   **[setData(data)](#setdatadata)**  


    Sets additional data or custom attributes in the tax response.


### `setData(data)`

Sets additional data or custom attributes in the tax response.

#### Signature

`global void setData(Map<String, Object> data)`



#### Parameters

-   **_data_**:

    Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object\> Additional data or custom attributes to be included in the tax response.


#### Return Value

Type: void

