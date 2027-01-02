---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cc0e1c0af783271a82a34f7a46894d2d5a5aae87d9fbaba81d1eab46f821cbc
title: ProductRecommendationRule Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/productrecommendationrule/apex-class-runtime-industries-cpq-productrecommendationrule.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-productrecommendationrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6503167e04d263be78613c1f4adc1bea14c21581268ec0ad84ac2daec1b651cc
products:
  - Revenue Cloud
---

# ProductRecommendationRule Class

Represents a product recommendation rule that is evaluated during product configuration. Product recommendation rules suggest additional products to users based on configuration conditions.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[ProductRecommendationRule Constructor](#productrecommendationrule-constructor)**  


    Learn more about the constructor that's available with the ProductRecommendationRule class.

-   **[ProductRecommendationRule Properties](#productrecommendationrule-properties)**  


    Contains properties to store product recommendation rule details from configuration rule evaluation.


## ProductRecommendationRule Constructor

Learn more about the constructor that's available with the ProductRecommendationRule class.

The `ProductRecommendationRule` class includes this constructor.

-   **[ProductRecommendationRule(referenceId, productIds, message, recordType, target, scope)](#productrecommendationrulereferenceid-productids-message-recordtype-target-scope)**  


    Constructor to create a ProductRecommendationRule instance with the specified recommendation details.


### `ProductRecommendationRule(referenceId, productIds, message, recordType, target, scope)`

Constructor to create a ProductRecommendationRule instance with the specified recommendation details.

#### Signature

`public ProductRecommendationRule(String referenceId, List<String> productIds, String message, String recordType, String target, String scope)`



#### Parameters

**_referenceId_**

Type: String

The reference ID of the product recommendation rule.

**_productIds_**

Type: List\<String>

List of product IDs that are recommended.

**_message_**

Type: String

The message to display with the product recommendation.

**_recordType_**

Type: String

The record type associated with the recommendation.

**_target_**

Type: String

The target of the recommendation rule.

**_scope_**

Type: String

The scope of the recommendation rule.

## ProductRecommendationRule Properties

Contains properties to store product recommendation rule details from configuration rule evaluation.

The `ProductRecommendationRule` class includes these properties.

-   **[message](#message)**  


    Get the message value.

-   **[productIds](#productids)**  


    Get the list of productid.

-   **[recordType](#recordtype)**  


    Get the recordtype value.

-   **[referenceId](#referenceid)**  


    Get the ID of the reference.

-   **[scope](#scope)**  


    Get the scope value.

-   **[target](#target)**  


    Get the target value.


### `message`

Get the message value.

#### Signature

`public String message {get; set;}`



#### Property Value

Type: String

### `productIds`

Get the list of productid.

#### Signature

`public List<String> productIds {get; set;}`



#### Property Value

Type: List\<String>

### `recordType`

Get the recordtype value.

#### Signature

`public String recordType {get; set;}`



#### Property Value

Type: String

### `referenceId`

Get the ID of the reference.

#### Signature

`public String referenceId {get; set;}`



#### Property Value

Type: String

### `scope`

Get the scope value.

#### Signature

`public String scope {get; set;}`



#### Property Value

Type: String

### `target`

Get the target value.

#### Signature

`public String target {get; set;}`



#### Property Value

Type: String

