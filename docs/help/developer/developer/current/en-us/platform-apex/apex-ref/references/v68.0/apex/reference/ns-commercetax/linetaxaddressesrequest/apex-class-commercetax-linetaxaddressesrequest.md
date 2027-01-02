---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd0e88dd095d579d9907217ce981a584b42a2729ced18b9ce4302cd21e1490f0
title: LineTaxAddressesRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/linetaxaddressesrequest/apex-class-commercetax-linetaxaddressesrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-linetaxaddressesrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df5fc25dac062787877723ae71f04b3bdb604b8d6eccea21a34ac7aab06596b2
products:
  - Salesforce Platform
---

# LineTaxAddressesRequest Class

Stores details of the addresses applied per line item in a tax calculation request.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)

-   **[LineTaxAddressesRequest Constructors](#linetaxaddressesrequest-constructors)**  


    Learn more about the constructors available with the `LineTaxAddressesRequest` class.

-   **[LineTaxAddressesRequest Properties](#linetaxaddressesrequest-properties)**  


    Learn more about the available properties with the `LineTaxAddressesRequest` class.

-   **[LineTaxAddressesRequest Methods](#linetaxaddressesrequest-methods)**  


    Learn more about the available methods with the `LineTaxAddressesRequest` class.


## LineTaxAddressesRequest Constructors

Learn more about the constructors available with the `LineTaxAddressesRequest` class.

The `LineTaxAddressesRequest` class includes these constructors.

-   **[LineTaxAddressesRequest(shipFrom, shipTo, soldTo, billTo, taxEngineAddress)](#linetaxaddressesrequestshipfrom-shipto-soldto-billto-taxengineaddress)**  


    Constructor for initializing the required addresses for a line item of the tax addresses request such as the ship to, ship from, and bill to addresses. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### `LineTaxAddressesRequest(shipFrom, shipTo, soldTo, billTo, taxEngineAddress)`

Constructor for initializing the required addresses for a line item of the tax addresses request such as the ship to, ship from, and bill to addresses. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global LineTaxAddressesRequest(commercetax.TaxAddressRequest shipFrom, commercetax.TaxAddressRequest shipTo, commercetax.TaxAddressRequest soldTo, commercetax.TaxAddressRequest billTo, commercetax.TaxAddressRequest taxEngineAddress)`



#### Parameters

-   **_shipFrom_**: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressesrequest/apex-class-commercetax-taxaddressesrequest.md#taxaddressesrequest-class) Address where a line item was shipped from.
-   **_shipTo_**: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressesrequest/apex-class-commercetax-taxaddressesrequest.md#taxaddressesrequest-class) Address where a line item is shipped to.
-   **_soldTo_**: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressesrequest/apex-class-commercetax-taxaddressesrequest.md#taxaddressesrequest-class) Address of the line item's buyer.
-   **_billTo_**: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressesrequest/apex-class-commercetax-taxaddressesrequest.md#taxaddressesrequest-class) Person or group who was billed for the line item.
-   **_taxEngineAddress_**: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressesrequest/apex-class-commercetax-taxaddressesrequest.md#taxaddressesrequest-class) Address that the tax engine uses to calculate tax.

## LineTaxAddressesRequest Properties

Learn more about the available properties with the `LineTaxAddressesRequest` class.

The `LineTaxAddressesRequest` class includes these properties.

-   **[billTo](#billto)**  


    The Bill To address for a line item.

-   **[shipFrom](#shipfrom)**  


    The Ship From address for a line item.

-   **[shipTo](#shipto)**  


    The Ship To address for a line item.

-   **[soldTo](#soldto)**  


    The Sold To address for a line item.


### `billTo`

The Bill To address for a line item.

#### Signature

`global commercetax.TaxAddressRequest billTo {get; set;}`



#### Property Value

Type: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressesrequest/apex-class-commercetax-taxaddressesrequest.md#taxaddressesrequest-class)

### `shipFrom`

The Ship From address for a line item.

#### Signature

`global commercetax.TaxAddressRequest shipFrom {get; set;}`



#### Property Value

Type: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

### `shipTo`

The Ship To address for a line item.

#### Signature

`global commercetax.TaxAddressRequest shipTo {get; set;}`



#### Property Value

Type: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

### `soldTo`

The Sold To address for a line item.

#### Signature

`global commercetax.TaxAddressRequest soldTo {get; set;}`



#### Property Value

Type: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

## LineTaxAddressesRequest Methods

Learn more about the available methods with the `LineTaxAddressesRequest` class.

The `LineTaxAddressesRequest` class includes these methods.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `LineTaxAddressesRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the `equals()` method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `LineTaxAddressesRequest` by determining the uniquness of the external object records in a list.

-   **[toString()](#tostring)**  


    Converts a value to a string.


### `equals(obj)`

Maintains the integrity of lists of type `LineTaxAddressesRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the `equals()` method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type:

    Object External object whose key is to be validated.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `hashCode()`

Maintains the integrity of lists of type `LineTaxAddressesRequest` by determining the uniquness of the external object records in a list.

#### Signature

`global Integer hashCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `toString()`

Converts a value to a string.

#### Signature

`global String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

