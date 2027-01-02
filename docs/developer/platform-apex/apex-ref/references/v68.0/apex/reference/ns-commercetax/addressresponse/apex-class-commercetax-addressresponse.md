---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7006c9a02bd5d2f035ebcbc6832dc22bc49c352470696bd9a506064ece41815d
title: AddressResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/addressresponse/apex-class-commercetax-addressresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-addressresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 340a7c3982e7142cc1a5f6c2b0048b3bc15be0f975d65850716b081d081d1802
products:
  - Salesforce Platform
---

# AddressResponse Class

Contains a location code sent from the external tax engine.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)

## Usage

Use the `AddressResponse` class to set unique values for each address.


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

-   **[AddressResponse Methods](#addressresponse-methods)**  


    Learn more about the available methods with the `AddressResponse` class.


## AddressResponse Methods

Learn more about the available methods with the `AddressResponse` class.

The `AddressResponse` class includes these methods.

-   **[setLocationCode(locationCode)](#setlocationcodelocationcode)**  


    Sets the value of a LocationCode field.


### `setLocationCode(locationCode)`

Sets the value of a LocationCode field.

#### Signature

`global void setLocationCode(String locationCode)`



#### Parameters

-   **_locationCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    A code that contains address information. This value can be passed to a method that sets the value of an address field.


#### Return Value

Type: void

