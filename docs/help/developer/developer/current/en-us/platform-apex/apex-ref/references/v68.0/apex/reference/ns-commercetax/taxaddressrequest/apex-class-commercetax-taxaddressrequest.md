---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f439977ac1c6ff2a82daccbfa5ddf7cc4ebfac494e3b4a0f1c7019ce3ee95cfc
title: TaxAddressRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/taxaddressrequest/apex-class-commercetax-taxaddressrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-taxaddressrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b58bf6d877a2c202e3f807f981921500fbcdee995e402226a665dcc84e2e7418
products:
  - Salesforce Platform
---

# TaxAddressRequest Class

Contains address details used for tax calculation.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)





-   **[TaxAddressRequest Constructors](#taxaddressrequest-constructors)**  


    Learn more about the available constructors with the `TaxAddressRequest` class.

-   **[TaxAddressRequest Properties](#taxaddressrequest-properties)**  


    Learn more about the available properties with the `TaxAddressRequest` class.

-   **[TaxAddressRequest Methods](#taxaddressrequest-methods)**  


    Learn more about the available methods with the `TaxAddressRequest` class.


## TaxAddressRequest Constructors

Learn more about the available constructors with the `TaxAddressRequest` class.

The `TaxAddressRequest` class includes these constructors.

-   **[TaxAddressRequest(city, country, latitude, longitude, postalCode, state, street, locationCode)](#taxaddressrequestcity-country-latitude-longitude-postalcode-state-street-locationcode)**  


    Initializes the `TaxAddressRequest` object using address details. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### `TaxAddressRequest(city, country, latitude, longitude, postalCode, state, street, locationCode)`

Initializes the `TaxAddressRequest` object using address details. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global TaxAddressRequest(String city, String country, Double latitude, Double longitude, String postalCode, String state, String street, String locationCode)`



#### Parameters

-   **_city_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    City used in an address, which is required for tax calculation.

-   **_country_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Country used in an address, which is required for tax calculation.

-   **_latitude_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    Latitude used in an address, which is required for tax calculation.

-   **_longitude_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    Longitude used in an address, which is required for tax calculation.

-   **_postalCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Postal code used in an address, which is required for tax calculation.

-   **_state_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    State used in an address, which is required for tax calculation.

-   **_street_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Street used in an address, which is required for tax calculation.

-   **_locationCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Location code used in an address, which is required for tax calculation.


## TaxAddressRequest Properties

Learn more about the available properties with the `TaxAddressRequest` class.

The `TaxAddressRequest` class includes these properties.

-   **[city](#city)**  


    City used in an address, which is required for tax calculation.

-   **[country](#country)**  


    Country used in an address, which is required for tax calculation.

-   **[countryCode](#countrycode)**  


    Country code used in an address, which is required for tax calculation.

-   **[latitude](#latitude)**  


    Latitude used in an address, which is required for tax calculation.

-   **[locationCode](#locationcode)**  


    Location code used in an address, which is required for tax calculation.

-   **[longitude](#longitude)**  


    Longitude used in an address, which is required for tax calculation.

-   **[postalCode](#postalcode)**  


    Postal code used in an address, which is required for tax calculation.

-   **[state](#state)**  


    State used in an address, which is required for tax calculation.

-   **[stateCode](#statecode)**  


    State code used in an address, which is required for tax calculation.

-   **[street](#street)**  


    Street used in an address, which is required for tax calculation.


### `city`

City used in an address, which is required for tax calculation.

#### Signature

`global String city {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `country`

Country used in an address, which is required for tax calculation.

#### Signature

`global String country {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `countryCode`

Country code used in an address, which is required for tax calculation.

#### Signature

`global String countryCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `latitude`

Latitude used in an address, which is required for tax calculation.

#### Signature

`global Double latitude {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `locationCode`

Location code used in an address, which is required for tax calculation.

#### Signature

`global String locationCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `longitude`

Longitude used in an address, which is required for tax calculation.

#### Signature

`global Double longitude {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `postalCode`

Postal code used in an address, which is required for tax calculation.

#### Signature

`global String postalCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `state`

State used in an address, which is required for tax calculation.

#### Signature

`global String state {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `stateCode`

State code used in an address, which is required for tax calculation.

#### Signature

`global String stateCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `street`

Street used in an address, which is required for tax calculation.

#### Signature

`global String street {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## TaxAddressRequest Methods

Learn more about the available methods with the `TaxAddressRequest` class.

The `TaxAddressRequest` class includes these methods.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type TaxAddressRequest by determining the equality of external objects in a list. This method is dynamic and based on the `equals()` method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `TaxAddressRequest` by determining the uniqueness of the external object in a list.

-   **[toString()](#tostring)**  


    Converts a date to a string.


### `equals(obj)`

Maintains the integrity of lists of type TaxAddressRequest by determining the equality of external objects in a list. This method is dynamic and based on the `equals()` method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type:

    Object External object whose key is to be validated.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `hashCode()`

Maintains the integrity of lists of type `TaxAddressRequest` by determining the uniqueness of the external object in a list.

#### Signature

`global Integer hashCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `toString()`

Converts a date to a string.

#### Signature

`global String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

