---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48c52a0e1ec6d348c3f3e267f491ca7f93777e98580d91ab76f9863b98b6a43d
title: Address Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/address/apex-class-richmessaging-address.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70da1a2f19c8ee3280851ceb8cf43bfe3f727bfdd6eb2e71a3cff82c9cbfbc55
products:
  - Salesforce Platform
---

# Address Class

Represents a postal address.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[Address Properties](#address-properties)**  


## Address Properties

The following are properties for `Address`.

-   **[addressLines](#addresslines)**  


    The street address lines (street, unit, etc.) of the postal address.

-   **[addressLinesValue](#addresslinesvalue)**  


    The street address lines variable of the postal address.

-   **[subLocality](#sublocality)**  


    The sub-locality information associated with the address (defined at the city level).

-   **[subLocalityValue](#sublocalityvalue)**  


    The sub-locality variable of the address.

-   **[locality](#locality)**  


    The locality (city) of the postal address.

-   **[localityValue](#localityvalue)**  


    The locality variable of the postal address.

-   **[postalCode](#postalcode)**  


    The postal code (zip or postal code) of the address.

-   **[postalCodeValue](#postalcodevalue)**  


    The postal code variable of the address.

-   **[subAdministrativeArea](#subadministrativearea)**  


    The sub-administrative area (county or other region) of the address.

-   **[subAdministrativeAreaValue](#subadministrativeareavalue)**  


    The sub-administrative area variable of the address.

-   **[administrativeArea](#administrativearea)**  


    The administrative area (state or province) of the address.

-   **[administrativeAreaValue](#administrativeareavalue)**  


    The administrative area variable of the address.

-   **[country](#country)**  


    The country of the address.

-   **[countryValue](#countryvalue)**  


    The country variable of the address.

-   **[countryCode](#countrycode)**  


    The ISO country code of the address.

-   **[countryCodeValue](#countrycodevalue)**  


    The country code variable of the address.


### `addressLines`

The street address lines (street, unit, etc.) of the postal address.

#### Signature

`public List<String> addressLines {get; set;}`



#### Property Value

Type: List\<String>

### `addressLinesValue`

The street address lines variable of the postal address.

#### Signature

`public List<String> addressLinesValue {get; set;}`



#### Property Value

Type: List\<String>

### `subLocality`

The sub-locality information associated with the address (defined at the city level).

#### Signature

`public String subLocality {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `subLocalityValue`

The sub-locality variable of the address.

#### Signature

`public String subLocalityValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `locality`

The locality (city) of the postal address.

#### Signature

`public String locality {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `localityValue`

The locality variable of the postal address.

#### Signature

`public String localityValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `postalCode`

The postal code (zip or postal code) of the address.

#### Signature

`public String postalCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `postalCodeValue`

The postal code variable of the address.

#### Signature

`public String postalCodeValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `subAdministrativeArea`

The sub-administrative area (county or other region) of the address.

#### Signature

`public String subAdministrativeArea {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `subAdministrativeAreaValue`

The sub-administrative area variable of the address.

#### Signature

`public String subAdministrativeAreaValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `administrativeArea`

The administrative area (state or province) of the address.

#### Signature

`public String administrativeArea {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `administrativeAreaValue`

The administrative area variable of the address.

#### Signature

`public String administrativeAreaValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `country`

The country of the address.

#### Signature

`public String country {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `countryValue`

The country variable of the address.

#### Signature

`public String countryValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `countryCode`

The ISO country code of the address.

#### Signature

`public String countryCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `countryCodeValue`

The country code variable of the address.

#### Signature

`public String countryCodeValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

