---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bedbb3357a556d3c4517faccd3a775f11fd94ca3f64caefef65ef13d3a0d7232
title: Class AddressBook
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.customer.AddressBook.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AddressBook.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f9c8fb3cb2e5b1a030cbf23adc0cf1eb5733266f784a9136fea9bbb98732def
products:
  - B2C Commerce
---

# Class AddressBook

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.customer.AddressBook](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AddressBook.md)

Represents a set of addresses associated with a specific customer.
The AddressBook object gets its data from the Profile object for the customer.
When scripting, this class allows AddressBook to be treated as a separate object
from the Profile. However, data is only stored in the platform in the Profile object
and there is no separate AddressBook object. For this reason, the AddressBook ID is
always the customer profile ID.


**Note:** this class allows access to sensitive personal and private information.
Pay attention to appropriate legal and regulatory requirements when developing.



## Property Summary

| Property | Description |
| --- | --- |
| [addresses](#addresses): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)` | Returns a sorted list of addresses in the address book. |
| [preferredAddress](#preferredaddress): [CustomerAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerAddress.md) | Returns the address that has been defined as the customer's preferred  address. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [createAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AddressBook.md#createaddressstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a new, empty address object with the specified name. |
| [getAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AddressBook.md#getaddressstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the address with the given name from the address book. |
| [getAddresses](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AddressBook.md#getaddresses)() | Returns a sorted list of addresses in the address book. |
| [getPreferredAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AddressBook.md#getpreferredaddress)() | Returns the address that has been defined as the customer's preferred  address. |
| [removeAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AddressBook.md#removeaddresscustomeraddress)([CustomerAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerAddress.md)) | Removes the specified address from the address book. |
| [setPreferredAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AddressBook.md#setpreferredaddresscustomeraddress)([CustomerAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerAddress.md)) | Sets the specified address as the customer's preferred address. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### addresses
- addresses: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`
  - : Returns a sorted list of addresses in the address book.  The addresses
      are sorted so that the preferred address is always sorted first.  The
      remaining addresses are sorted alphabetically by ID.



---

### preferredAddress
- preferredAddress: [CustomerAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerAddress.md)
  - : Returns the address that has been defined as the customer's preferred
      address.



---

## Method Details

### createAddress(String)
- createAddress(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [CustomerAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerAddress.md)
  - : Creates a new, empty address object with the specified name.

    **Parameters:**
    - name - the ID of the address to create, must not be null.

    **Returns:**
    - the new address object or null if an address with the given name
              already exists in the address book.


    **Throws:**
    - NullArgumentException - If passed 'name' is null.
    - IllegalArgumentException - If passed 'name' is not null, but an                 empty string.


---

### getAddress(String)
- getAddress(id: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [CustomerAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerAddress.md)
  - : Returns the address with the given name from the address book. The name
      is a unique identifier of the address within the address book.


    **Parameters:**
    - id - An address ID, must not be null.

    **Returns:**
    - The Address object or null if the address does not exist.

    **Throws:**
    - NullArgumentException - If passed 'id' is null.
    - IllegalArgumentException - If passed 'id' is not null, but an                 empty string.


---

### getAddresses()
- getAddresses(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns a sorted list of addresses in the address book.  The addresses
      are sorted so that the preferred address is always sorted first.  The
      remaining addresses are sorted alphabetically by ID.


    **Returns:**
    - Sorted List of customer addresses in the address book.


---

### getPreferredAddress()
- getPreferredAddress(): [CustomerAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerAddress.md)
  - : Returns the address that has been defined as the customer's preferred
      address.


    **Returns:**
    - the default CustomerAddress object, or null if there is no
              preferred address.



---

### removeAddress(CustomerAddress)
- removeAddress(address: [CustomerAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerAddress.md)): void
  - : Removes the specified address from the address book. Because an address
      can be associated with a product list, you may want to verify if the
      address is being used by a product list. See ProductListMgr.findAddress().


    **Parameters:**
    - address - the address to remove, must not be null.


---

### setPreferredAddress(CustomerAddress)
- setPreferredAddress(anAddress: [CustomerAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.CustomerAddress.md)): void
  - : Sets the specified address as the customer's preferred address. If null
      is passed, and there is an existing preferred address, then the address
      book will have no preferred address.


    **Parameters:**
    - anAddress - the address to be set as preferred, or null if the goal             is to unset the existing preferred address.


---


