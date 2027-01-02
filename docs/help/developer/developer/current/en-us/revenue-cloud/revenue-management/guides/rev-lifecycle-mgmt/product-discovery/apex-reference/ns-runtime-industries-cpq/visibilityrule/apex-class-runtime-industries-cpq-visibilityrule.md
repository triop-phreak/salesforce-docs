---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ca74679de1e9a4ee64ed83fa0de3f9a8c138634b84f472b75e21401fd731873
title: VisibilityRule Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/visibilityrule/apex-class-runtime-industries-cpq-visibilityrule.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-visibilityrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a94c1ba246a4eef4bb15e3666cf4751b3d58b1893338b6332a3fe5c36475a157
products:
  - Revenue Cloud
---

# VisibilityRule Class

Represents a visibility rule that is evaluated during product configuration. Visibility rules control the visibility of products, attributes, or other UI elements based on configuration conditions.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[VisibilityRule Constructor](#visibilityrule-constructor)**  


    Learn more about the constructor that's available with the VisibilityRule class.

-   **[VisibilityRule Properties](#visibilityrule-properties)**  


    Contains properties to store visibility rule details from configuration rule evaluation.


## VisibilityRule Constructor

Learn more about the constructor that's available with the VisibilityRule class.

The `VisibilityRule` class includes this constructor.

-   **[VisibilityRule(stiId, prcId, attributeId, attributePicklistValueId, target, scope, type, productIds, message)](#visibilityrulestiid-prcid-attributeid-attributepicklistvalueid-target-scope-type-productids-message)**  


    Constructor to create a VisibilityRule instance with the specified visibility rule details.


### `VisibilityRule(stiId, prcId, attributeId, attributePicklistValueId, target, scope, type, productIds, message)`

Constructor to create a VisibilityRule instance with the specified visibility rule details.

#### Signature

`public VisibilityRule(String stiId, String prcId, String attributeId, String attributePicklistValueId, String target, String scope, String type, List<String> productIds, String message)`



#### Parameters

**_stiId_**

Type: String

The ID of the Sales Transaction Item (STI) associated with this visibility rule.

**_prcId_**

Type: String

The ID of the Product Relationship Configuration (PRC) associated with this visibility rule.

**_attributeId_**

Type: String

The ID of the attribute associated with this visibility rule.

**_attributePicklistValueId_**

Type: String

The ID of the attribute picklist value associated with this visibility rule.

**_target_**

Type: String

The target of the visibility rule (for example, product, attribute, or component).

**_scope_**

Type: String

The scope of the visibility rule.

**_type_**

Type: String

The type of visibility rule (for example, Show or Hide).

**_productIds_**

Type: List\<String>

List of product IDs affected by this visibility rule.

**_message_**

Type: String

The message to display when the visibility rule is applied.

## VisibilityRule Properties

Contains properties to store visibility rule details from configuration rule evaluation.

The `VisibilityRule` class includes these properties.

-   **[attributeId](#attributeid)**  


    Get the ID of the attribute.

-   **[attributePicklistValueId](#attributepicklistvalueid)**  


    Get the ID of the attributepicklistvalue.

-   **[message](#message)**  


    Get the message value.

-   **[prcId](#prcid)**  


    Get the ID of the prc.

-   **[productId](#productid)**  


    Get the ID of the product.

-   **[scope](#scope)**  


    Get the scope value.

-   **[stiId](#stiid)**  


    Get the ID of the sti.

-   **[target](#target)**  


    Get the target value.

-   **[type](#type)**  


    Get the type value.


### `attributeId`

Get the ID of the attribute.

#### Signature

`public String attributeId {get; set;}`



#### Property Value

Type: String

### `attributePicklistValueId`

Get the ID of the attributepicklistvalue.

#### Signature

`public String attributePicklistValueId {get; set;}`



#### Property Value

Type: String

### `message`

Get the message value.

#### Signature

`public String message {get; set;}`



#### Property Value

Type: String

### `prcId`

Get the ID of the prc.

#### Signature

`public String prcId {get; set;}`



#### Property Value

Type: String

### `productId`

Get the ID of the product.

#### Signature

`public List<String> productId {get; set;}`



#### Property Value

Type: List\<String>

### `scope`

Get the scope value.

#### Signature

`public String scope {get; set;}`



#### Property Value

Type: String

### `stiId`

Get the ID of the sti.

#### Signature

`public String stiId {get; set;}`



#### Property Value

Type: String

### `target`

Get the target value.

#### Signature

`public String target {get; set;}`



#### Property Value

Type: String

### `type`

Get the type value.

#### Signature

`public String type {get; set;}`



#### Property Value

Type: String

