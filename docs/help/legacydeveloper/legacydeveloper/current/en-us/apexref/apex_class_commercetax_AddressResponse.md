---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d1693cb0618ed7a49366ce3752ffd349fa99304f5bce0b16ed6988fa92682a39
title: AddressResponse Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_commercetax_AddressResponse.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_AddressResponse.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 535ac4a5d0082e753b31385bb93101c291581905b023e24049d8c8d9574acc0f
description: Contains a location code sent from the external tax engine.Learn more about the available methods with the AddressResponse class.Sets the value of a LocationCode field.
---
# AddressResponse Class

Contains a location code sent from the external tax engine.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_commercetax.htm "Manage the communication between Salesforce and an external tax engine.")

## Usage

Use the AddressResponse class to set unique values for each address.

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

- **[AddressResponse Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_AddressResponse.htm#apex_commercetax_AddressResponse_methods)**  
    Learn more about the available methods with the AddressResponse class.

## AddressResponse Methods

Learn more about the available methods with the AddressResponse class.

The AddressResponse class includes these methods.

- **[setLocationCode(locationCode)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_AddressResponse.htm#apex_commercetax_AddressResponse_setLocationCode)**  
    Sets the value of a LocationCode field.

### setLocationCode(locationCode)

Sets the value of a LocationCode field.

#### Signature

global void setLocationCode(String locationCode)

#### Parameters

- **locationCode**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
    
    A code that contains address information. This value can be passed to a method that sets the value of an address field.

#### Return Value

Type: void