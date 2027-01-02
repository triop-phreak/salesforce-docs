---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f31c3d2eadf500ccdc9b2ba9f48a52d15dad5b7b00b206485e23f44d124113e3
title: BuyerGroupResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercebuygrp/buyergroupresponse/apex-class-commercebuygrp-buyergroupresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercebuygrp-buyergroupresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e986268883fab4e892c91547ad5abb4337bf602af30a5177c0bd633489265ae
products:
  - Salesforce Platform
---

# BuyerGroupResponse Class

Contains constructors and methods to retrieve the buyer groups associated with a user.

## Namespace

[CommerceBuyGrp](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercebuygrp.md)

-   **[BuyerGroupResponse Constructors](#buyergroupresponse-constructors)**  

-   **[BuyerGroupResponse Methods](#buyergroupresponse-methods)**  


## BuyerGroupResponse Constructors

The following are constructors for `BuyerGroupResponse`.

-   **[BuyerGroupResponse(buyerGroupIds)](#buyergroupresponsebuyergroupids)**  


    Creates a new instance of the `CommerceBuyGrp.BuyerGroupResponse` class using the specified `buyerGroupIds` payload parameter.

-   **[BuyerGroupResponse()](#buyergroupresponse)**  


    Creates a new instance of the `CommerceBuyGrp.BuyerGroupResponse` class.


### `BuyerGroupResponse(buyerGroupIds)`

Creates a new instance of the `CommerceBuyGrp.BuyerGroupResponse` class using the specified `buyerGroupIds` payload parameter.

#### Signature

`public BuyerGroupResponse(Set<String> buyerGroupIds)`



#### Parameters

-   **_buyerGroupIds_**:

    Type: Set\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    List of buyer group IDs for a user.


### `BuyerGroupResponse()`

Creates a new instance of the `CommerceBuyGrp.BuyerGroupResponse` class.

#### Signature

`public BuyerGroupResponse()`



## BuyerGroupResponse Methods

The following are methods for `BuyerGroupResponse`.

-   **[getBuyerGroupIds()](#getbuyergroupids)**  


    Retrieves a list of evaluated buyer group IDs assigned to a user.

-   **[setBuyerGroupIds(buyerGroupIds)](#setbuyergroupidsbuyergroupids)**  


    Sets a list of evaluated buyer group IDs assigned to a user.

-   **[setError(errorMessage, localizedErrorMessage)](#seterrorerrormessage-localizederrormessage)**  


    Sets the error message to be returned when the evaluation of buyer group IDs fails.


### `getBuyerGroupIds()`

Retrieves a list of evaluated buyer group IDs assigned to a user.

#### Signature

`public Set<String> getBuyerGroupIds()`



#### Return Value

Type: Set\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### `setBuyerGroupIds(buyerGroupIds)`

Sets a list of evaluated buyer group IDs assigned to a user.

#### Signature

`public void setBuyerGroupIds(Set<String> buyerGroupIds)`



#### Parameters

-   **_buyerGroupIds_**:

    Type: Set\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>


#### Return Value

Type: void

### `setError(errorMessage, localizedErrorMessage)`

Sets the error message to be returned when the evaluation of buyer group IDs fails.

#### Signature

`public void setError(String errorMessage, String localizedErrorMessage)`



#### Parameters

-   **_errorMessage_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The message stating the reason for the error.

-   **_localizedErrorMessage_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The translated error message.


#### Return Value

Type: void

