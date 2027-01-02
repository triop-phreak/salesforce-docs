---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45521a8c5c5e4f6ab7ed475acfc614dc5cbcb4905d48b8a1e12b0a46cbda6cae
title: AddressableContact Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-richmessaging/addressablecontact/apex-class-richmessaging-addressablecontact.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-addressablecontact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2359c2bde4ea43930b2407bea17e81dff73920f7786ca1a5a00213ccc1aaebea
products:
  - Salesforce Platform
---

# AddressableContact Class

Represents an addressable contact.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[AddressableContact Constructors](#addressablecontact-constructors)**  

-   **[AddressableContact Properties](#addressablecontact-properties)**  


## AddressableContact Constructors

The following are constructors for `AddressableContact`.

-   **[AddressableContact(givenName, phoneticGivenName, familyName, phoneticFamilyName, emailAddress, phoneNumber, postalAddress)](#addressablecontactgivenname-phoneticgivenname-familyname-phoneticfamilyname-emailaddress-phonenumber-postaladdress)**  


    Creates a new instance of the `RichMessaging.AddressableContact` class.


### `AddressableContact(givenName, phoneticGivenName, familyName, phoneticFamilyName, emailAddress, phoneNumber, postalAddress)`

Creates a new instance of the `RichMessaging.AddressableContact` class.

#### Signature

`public AddressableContact(String givenName, String phoneticGivenName, String familyName, String phoneticFamilyName, String emailAddress, String phoneNumber, RichMessaging.PostalAddress postalAddress)`



#### Parameters

-   **_givenName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The contact’s first name.
-   **_phoneticGivenName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The phonetic spelling of the contact’s first name.
-   **_familyName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The contact’s surname.
-   **_phoneticFamilyName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The phonetic spelling of the contact’s surname.
-   **_emailAddress_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The contact’s email address.
-   **_phoneNumber_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The contact’s phone number.
-   **_postalAddress_**: Type: [RichMessaging.PostalAddress](https://developer.salesforce.com/docs/platform/apex-ref/references/postaladdress/apex-class-richmessaging-postaladdress.md#postaladdress-class) The contact’s postal address.

## AddressableContact Properties

The following are properties for `AddressableContact`.

-   **[emailAddress](#emailaddress)**  


    The contact’s email address.

-   **[familyName](#familyname)**  


    The contact’s surname.

-   **[givenName](#givenname)**  


    The contact’s first name.

-   **[phoneNumber](#phonenumber)**  


    The contact’s phone number.

-   **[phoneticFamilyName](#phoneticfamilyname)**  


    The phonetic spelling of the contact’s surname.

-   **[phoneticGivenName](#phoneticgivenname)**  


    The phonetic spelling of the contact’s first name.

-   **[postalAddress](#postaladdress)**  


    The contact’s postal address.


### `emailAddress`

The contact’s email address.

#### Signature

`public String emailAddress {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `familyName`

The contact’s surname.

#### Signature

`public String familyName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `givenName`

The contact’s first name.

#### Signature

`public String givenName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `phoneNumber`

The contact’s phone number.

#### Signature

`public String phoneNumber {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `phoneticFamilyName`

The phonetic spelling of the contact’s surname.

#### Signature

`public String phoneticFamilyName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `phoneticGivenName`

The phonetic spelling of the contact’s first name.

#### Signature

`public String phoneticGivenName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `postalAddress`

The contact’s postal address.

#### Signature

`public RichMessaging.PostalAddress postalAddress {get; set;}`



#### Property Value

Type: [RichMessaging.PostalAddress](https://developer.salesforce.com/docs/platform/apex-ref/references/postaladdress/apex-class-richmessaging-postaladdress.md#postaladdress-class)

