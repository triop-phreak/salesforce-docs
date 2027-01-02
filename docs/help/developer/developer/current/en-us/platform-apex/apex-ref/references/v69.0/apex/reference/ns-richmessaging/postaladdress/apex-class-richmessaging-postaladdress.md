---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5d6160e80779803c8dedef7088bf77aa4212f8c6961a0d0a831de3cbd102e28
title: PostalAddress Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/postaladdress/apex-class-richmessaging-postaladdress.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-postaladdress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c9bbc8b9d5f26fd0b761dc698cad9c2915b7f2341fdd700d3fdd95a9fcb76af
products:
  - Salesforce Platform
---

# PostalAddress Class

Represents the postal address.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[PostalAddress Constructors](#postaladdress-constructors)**  

-   **[PostalAddress Properties](#postaladdress-properties)**  


## PostalAddress Constructors

The following are constructors for `PostalAddress`.

-   **[PostalAddress(addressLines, subLocality, locality, postalCode, subAdministrativeArea, administrativeArea, country, countryCode)](#postaladdressaddresslines-sublocality-locality-postalcode-subadministrativearea-administrativearea-country-countrycode)**  


    Creates a new instance of the `RichMessaging.PostalAddress` class.


### `PostalAddress(addressLines, subLocality, locality, postalCode, subAdministrativeArea, administrativeArea, country, countryCode)`

Creates a new instance of the `RichMessaging.PostalAddress` class.

#### Signature

`public PostalAddress(List<String> addressLines, String subLocality, String locality, String postalCode, String subAdministrativeArea, String administrativeArea, String country, String countryCode)`



#### Parameters

-   **_addressLines_**: Type: List\<String\> The street address.
-   **_subLocality_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The sub-locality of the address.
-   **_locality_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The locality of the address.
-   **_postalCode_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The postal code.
-   **_subAdministrativeArea_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The sub-administrative area.
-   **_administrativeArea_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The administrative area.
-   **_country_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The country.
-   **_countryCode_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The country code.

## PostalAddress Properties

The following are properties for `PostalAddress`.

-   **[addressLines](#addresslines)**  


    The street address.

-   **[administrativeArea](#administrativearea)**  


    The administrative area.

-   **[country](#country)**  


    The country.

-   **[countryCode](#countrycode)**  


    The country code.

-   **[locality](#locality)**  


    The locality of the address.

-   **[postalCode](#postalcode)**  


    The postal code.

-   **[subAdministrativeArea](#subadministrativearea)**  


    The sub-administrative area.

-   **[subLocality](#sublocality)**  


    The sub-locality of the address.


### `addressLines`

The street address.

#### Signature

`public List<String> addressLines {get; set;}`



#### Property Value

Type: List\<String>

### `administrativeArea`

The administrative area.

#### Signature

`public String administrativeArea {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `country`

The country.

#### Signature

`public String country {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `countryCode`

The country code.

#### Signature

`public String countryCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `locality`

The locality of the address.

#### Signature

`public String locality {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `postalCode`

The postal code.

#### Signature

`public String postalCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `subAdministrativeArea`

The sub-administrative area.

#### Signature

`public String subAdministrativeArea {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `subLocality`

The sub-locality of the address.

#### Signature

`public String subLocality {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

