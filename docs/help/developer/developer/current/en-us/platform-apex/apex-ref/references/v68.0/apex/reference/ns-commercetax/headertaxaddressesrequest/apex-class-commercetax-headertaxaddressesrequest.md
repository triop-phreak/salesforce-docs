---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0938f21ae74525d9b57cce1349ceda3ce54c232ad45254aedbd106b8179464d
title: HeaderTaxAddressesRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/headertaxaddressesrequest/apex-class-commercetax-headertaxaddressesrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-headertaxaddressesrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57ecea409d6be9a3e10c0569f9c19e91a63125be3fca6f971863fa24390ce774
products:
  - Salesforce Platform
---

# HeaderTaxAddressesRequest Class

Captures the address values that are applicable for the quote or order transaction.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)





-   **[HeaderTaxAddressesRequest Constructors](#headertaxaddressesrequest-constructors)**  


    Learn more about the constructors available with the `HeaderTaxAddressesRequest` class.

-   **[HeaderTaxAddressesRequest Properties](#headertaxaddressesrequest-properties)**  


    Learn more about the available properties with the `HeaderTaxAddressesRequest` class.

-   **[HeaderTaxAddressesRequest Methods](#headertaxaddressesrequest-methods)**  


    Learn more about the available methods with the `HeaderTaxAddressesRequest` class.


## HeaderTaxAddressesRequest Constructors

Learn more about the constructors available with the `HeaderTaxAddressesRequest` class.

The `HeaderTaxAddressesRequest` class includes these constructors.

-   **[HeaderTaxAddressesRequest(shipFrom, shipTo, soldTo, billTo, taxEngineAddress)](#headertaxaddressesrequestshipfrom-shipto-soldto-billto-taxengineaddress)**  


    Constructor for initializing the required addresses of the tax addresses request such as the ship from, ship to, sold to, and bill to addresses. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### `HeaderTaxAddressesRequest(shipFrom, shipTo, soldTo, billTo, taxEngineAddress)`

Constructor for initializing the required addresses of the tax addresses request such as the ship from, ship to, sold to, and bill to addresses. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global HeaderTaxAddressesRequest(commercetax.TaxAddressRequest shipFrom, commercetax.TaxAddressRequest shipTo, commercetax.TaxAddressRequest soldTo, commercetax.TaxAddressRequest billTo, commercetax.TaxAddressRequest taxEngineAddress)`



#### Parameters

-   **_shipFrom_**:

    Type: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

    Address where a line item was shipped from.

-   **_shipTo_**:

    Type: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

    Address where a line item was shipped to.

-   **_soldTo_**:

    Type: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

    Address of the line item's buyer.

-   **_billTo_**:

    Type: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

    Person or group who was billed

    for the line item.

-   **_taxEngineAddress_**:

    Type: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

    Address that the tax engine uses to calculate tax.


## HeaderTaxAddressesRequest Properties

Learn more about the available properties with the `HeaderTaxAddressesRequest` class.

The `HeaderTaxAddressesRequest` class includes these properties.

-   **[billTo](#billto)**  


    Specifies the billTo address for a line item on which tax was calculated.

-   **[shipFrom](#shipfrom)**  


    Specifies the shipFrom address for a line item on which tax was calculated.

-   **[shipTo](#shipto)**  


    Specifies the shipTo address for a line item on which tax was calculated.

-   **[soldTo](#soldto)**  


    Specifies the soldTo address for a line item on which tax was calculated.

-   **[taxEngineAddress](#taxengineaddress)**  


    Address used by the tax engine when calculating tax for a line item.


### `billTo`

Specifies the billTo address for a line item on which tax was calculated.

#### Signature

`global commercetax.TaxAddressRequest billTo {get; set;}`



#### Property Value

Type: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

### `shipFrom`

Specifies the shipFrom address for a line item on which tax was calculated.

#### Signature

`global commercetax.TaxAddressRequest shipFrom {get; set;}`



#### Property Value

Type: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

### `shipTo`

Specifies the shipTo address for a line item on which tax was calculated.

#### Signature

`global commercetax.TaxAddressRequest shipTo {get; set;}`



#### Property Value

Type: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

### `soldTo`

Specifies the soldTo address for a line item on which tax was calculated.

#### Signature

`global commercetax.TaxAddressRequest soldTo {get; set;}`



#### Property Value

Type: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

### `taxEngineAddress`

Address used by the tax engine when calculating tax for a line item.

#### Signature

`global commercetax.TaxAddressRequest taxEngineAddress {get; set;}`



#### Property Value

Type: [TaxAddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md#taxaddressrequest-class)

## HeaderTaxAddressesRequest Methods

Learn more about the available methods with the `HeaderTaxAddressesRequest` class.

The `HeaderTaxAddressesRequest` class includes these methods.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `HeaderTaxAddressesRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the `equals()` method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `TaxAddressesRequest` by determining the uniqueness of the external objects in a list.

-   **[toString()](#tostring)**  


    Converts a value to a string.


### `equals(obj)`

Maintains the integrity of lists of type `HeaderTaxAddressesRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the `equals()` method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type:

    Object External object whose key is to be validated.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `hashCode()`

Maintains the integrity of lists of type `TaxAddressesRequest` by determining the uniqueness of the external objects in a list.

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

