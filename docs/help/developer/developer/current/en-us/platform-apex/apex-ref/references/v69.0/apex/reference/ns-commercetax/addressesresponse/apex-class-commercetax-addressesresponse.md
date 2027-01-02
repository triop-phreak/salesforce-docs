---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5b34824987eb056da338e146a7fb49f8895603ec0bbcfa1f2e75b9b49b4c3a7
title: AddressesResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercetax/addressesresponse/apex-class-commercetax-addressesresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-addressesresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f58c912cdd44718323802512845c20f2ca4317734abe36e230cf116258ceb0c5
products:
  - Salesforce Platform
---

# AddressesResponse Class

Sets the tax address fields based on a response from the external tax engine. Contains setter methods for the Ship From, Ship To, and Sold To addresses.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)

## Usage

Because `AddressesResponse` contains multiple addresses, we recommend using multiple instances of `AddressResponse` to set unique values for each address.

## Example

This code sample represents a portion of the code used in a mock tax adapter. In this example, you create three `AddressResponse` classes, set their location codes, and pass them to the `Ship To`, `Ship From`, and `Sold To` setter methods in `AddressesResponse`. In an actual implementation, your `AddressResponse` classes already have a location code based on the response from the external tax engine.


```apex
commercetax.AddressesResponse addressesRes = new commercetax.AddressesResponse();

//AddressResponse containing ShipTo information
commercetax.AddressResponse shipToAddress = new commercetax.AddressResponse();
shipToAddress.setLocationCode('1234567');

//AddressResponse containing ShipFrom information
commercetax.AddressResponse shipFromAddress = new commercetax.AddressResponse();
shipFromAddress.setLocationCode('84720385');

//AddressResponse containing Sold To information
commercetax.AddressResponse soldToAddress = new commercetax.AddressResponse();
soldToAddress.setLocationCode('92381749');

//set values of addressesRes
addressesRes.setShipFrom(shipFromAddress);
addressesRes.setShipTo(shipToAddress);
addressesRes.setSoldTo(soldToAddress);


```

-   **[AddressesResponse Methods](#addressesresponse-methods)**  


    Learn more about the methods for AddressesResponse class.


## AddressesResponse Methods

Learn more about the methods for AddressesResponse class.

The `AddressesResponse` class includes these methods.

-   **[setShipFrom(shipFrom)](#setshipfromshipfrom)**  


    Sets the value of a ShipFrom address field.

-   **[setShipTo(shipTo)](#setshiptoshipto)**  


    Sets the value of a ShipTo address field.

-   **[setSoldTo(soldTo)](#setsoldtosoldto)**  


    Sets the value of a SoldTo address field.


### `setShipFrom(shipFrom)`

Sets the value of a ShipFrom address field.

#### Signature

`global void setShipFrom(commercetax.AddressResponse shipFrom)`



#### Parameters

-   **_shipFrom_**:

    Type: [AddressResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/addressresponse/apex-class-commercetax-addressresponse.md#addressresponse-class)

    A single address. Use this generic address parameter to store any type of address, such as Ship From, Ship To, and Sold To details. Users set the specific address in an `AddressResponse` instance and then pass that instance to the `AddressesResponse`’s `setShipTo()`, `setShipFrom()`, and `setSoldTo()` methods as needed.


#### Return Value

Type: void

### `setShipTo(shipTo)`

Sets the value of a ShipTo address field.

#### Signature

`global void setShipTo(commercetax.AddressResponse shipTo)`



#### Parameters

-   **_shipTo_**:

    Type: [AddressResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/addressresponse/apex-class-commercetax-addressresponse.md#addressresponse-class)

    Stores

    a single address. This is a generic address parameter and can be used to store any type of address, such as Ship From, Ship To, and Sold To details. Users set the specific address in an `AddressResponse` instance and then pass that instance to the `AddressesResponse`’s `setShipTo()`, `setShipFrom()`, and `setSoldTo()` methods as needed.


#### Return Value

Type: void

### `setSoldTo(soldTo)`

Sets the value of a SoldTo address field.

#### Signature

`global void setSoldTo(commercetax.AddressResponse soldTo)`



#### Parameters

-   **_soldTo_**:

    Type: [AddressResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/addressresponse/apex-class-commercetax-addressresponse.md#addressresponse-class)

    Stores

    a single address. This is a generic address parameter and can be used to store any type of address, such as Ship From, Ship To, Sold To details. Users set the specific address in an AddressResponse instance and then pass that instance to the `AddressesResponse`’s `setShipTo()`, `setShipFrom()`, and `setSoldTo()` methods as needed.


#### Return Value

Type: void

