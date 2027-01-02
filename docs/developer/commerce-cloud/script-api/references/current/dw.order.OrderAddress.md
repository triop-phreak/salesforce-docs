---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b8bf437839500569b19335097a2fe89a02b864781bd44eb93b728e1cfda4737
title: Class OrderAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.OrderAddress.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f2b1a3bb9f052e797b21a3374ff8379c8026f54ec8ae72259a20b8b447144ab
products:
  - B2C Commerce
---

# Class OrderAddress

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.order.OrderAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md)

The Address class represents a customer's address.


**Note:** this class allows access to sensitive personal and private information.
Pay attention to appropriate legal and regulatory requirements.



## Property Summary

| Property | Description |
| --- | --- |
| [address1](#address1): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the customer's first address. |
| [address2](#address2): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the customer's second address. |
| [city](#city): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Customer's City. |
| [companyName](#companyname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Customer's company name. |
| [countryCode](#countrycode): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md) | Returns the customer's country code. |
| [firstName](#firstname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Customer's first name. |
| [fullName](#fullname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns a concatenation of the Customer's first, middle,  and last names and it' suffix. |
| [jobTitle](#jobtitle): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the customer's job title. |
| [lastName](#lastname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the customer's last name. |
| [phone](#phone): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the customer's phone number. |
| [postBox](#postbox): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the customer's post box. |
| [postalCode](#postalcode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the customer's postal code. |
| [salutation](#salutation): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the customer's salutation. |
| [secondName](#secondname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the customer's second name. |
| [stateCode](#statecode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the customer's state. |
| [suffix](#suffix): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the customer's suffix. |
| [suite](#suite): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the customer's suite. |
| [title](#title): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the customer's title. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getAddress1](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getaddress1)() | Returns the customer's first address. |
| [getAddress2](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getaddress2)() | Returns the customer's second address. |
| [getCity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getcity)() | Returns the Customer's City. |
| [getCompanyName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getcompanyname)() | Returns the Customer's company name. |
| [getCountryCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getcountrycode)() | Returns the customer's country code. |
| [getFirstName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getfirstname)() | Returns the Customer's first name. |
| [getFullName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getfullname)() | Returns a concatenation of the Customer's first, middle,  and last names and it' suffix. |
| [getJobTitle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getjobtitle)() | Returns the customer's job title. |
| [getLastName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getlastname)() | Returns the customer's last name. |
| [getPhone](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getphone)() | Returns the customer's phone number. |
| [getPostBox](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getpostbox)() | Returns the customer's post box. |
| [getPostalCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getpostalcode)() | Returns the customer's postal code. |
| [getSalutation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getsalutation)() | Returns the customer's salutation. |
| [getSecondName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getsecondname)() | Returns the customer's second name. |
| [getStateCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getstatecode)() | Returns the customer's state. |
| [getSuffix](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getsuffix)() | Returns the customer's suffix. |
| [getSuite](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#getsuite)() | Returns the customer's suite. |
| [getTitle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#gettitle)() | Returns the customer's title. |
| [isEquivalentAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#isequivalentaddressobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns true if the specified address is equivalent to  this address. |
| [setAddress1](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setaddress1string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the customer's first address. |
| [setAddress2](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setaddress2string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the customer's second address. |
| [setCity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setcitystring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Customer's City. |
| [setCompanyName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setcompanynamestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Customer's company name. |
| [setCountryCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setcountrycodestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Customer's country code. |
| [setFirstName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setfirstnamestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Customer's first name. |
| [setJobTitle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setjobtitlestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the customer's job title. |
| [setLastName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setlastnamestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the customer's last name. |
| [setPhone](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setphonestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the customer's phone number. |
| [setPostBox](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setpostboxstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the customer's post box. |
| [setPostalCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setpostalcodestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the customer's postal code. |
| ~~[setSaluation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setsaluationstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Sets the customer's salutation. |
| [setSalutation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setsalutationstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the customer's salutation. |
| [setSecondName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setsecondnamestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the customer's second name. |
| [setStateCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setstatecodestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the customer's state. |
| [setSuffix](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setsuffixstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the customer's suffix. |
| [setSuite](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setsuitestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the customer's suite. |
| [setTitle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#settitlestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the customer's title. |

### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### address1
- address1: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's first address.


---

### address2
- address2: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's second address.


---

### city
- city: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Customer's City.


---

### companyName
- companyName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Customer's company name.


---

### countryCode
- countryCode: [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Returns the customer's country code.


---

### firstName
- firstName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Customer's first name.


---

### fullName
- fullName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns a concatenation of the Customer's first, middle,
      and last names and it' suffix.



---

### jobTitle
- jobTitle: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's job title.


---

### lastName
- lastName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's last name.


---

### phone
- phone: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's phone number.


---

### postBox
- postBox: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's post box.


---

### postalCode
- postalCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's postal code.


---

### salutation
- salutation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's salutation.


---

### secondName
- secondName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's second name.


---

### stateCode
- stateCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's state.


---

### suffix
- suffix: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's suffix.


---

### suite
- suite: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's suite.


---

### title
- title: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's title.


---

## Method Details

### getAddress1()
- getAddress1(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's first address.

    **Returns:**
    - the first address value.


---

### getAddress2()
- getAddress2(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's second address.

    **Returns:**
    - the second address value.


---

### getCity()
- getCity(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Customer's City.

    **Returns:**
    - the Customer's city.


---

### getCompanyName()
- getCompanyName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Customer's company name.

    **Returns:**
    - the company name.


---

### getCountryCode()
- getCountryCode(): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Returns the customer's country code.

    **Returns:**
    - the country code.


---

### getFirstName()
- getFirstName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Customer's first name.

    **Returns:**
    - the Customer first name.


---

### getFullName()
- getFullName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a concatenation of the Customer's first, middle,
      and last names and it' suffix.


    **Returns:**
    - a concatenation of the Customer's first, middle,
      and last names and it' suffix.



---

### getJobTitle()
- getJobTitle(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's job title.

    **Returns:**
    - the job title.


---

### getLastName()
- getLastName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's last name.

    **Returns:**
    - the last name.


---

### getPhone()
- getPhone(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's phone number.

    **Returns:**
    - the phone number.


---

### getPostBox()
- getPostBox(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's post box.

    **Returns:**
    - the postBox.


---

### getPostalCode()
- getPostalCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's postal code.

    **Returns:**
    - the postal code.


---

### getSalutation()
- getSalutation(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's salutation.

    **Returns:**
    - the customer's salutation.


---

### getSecondName()
- getSecondName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's second name.

    **Returns:**
    - the second name.


---

### getStateCode()
- getStateCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's state.

    **Returns:**
    - the state.


---

### getSuffix()
- getSuffix(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's suffix.

    **Returns:**
    - the suffix.


---

### getSuite()
- getSuite(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's suite.

    **Returns:**
    - the customer's suite.


---

### getTitle()
- getTitle(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's title.

    **Returns:**
    - the title.


---

### isEquivalentAddress(Object)
- isEquivalentAddress(address: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if the specified address is equivalent to
      this address. An equivalent address is an address whose
      core attributes contain the same values. The core attributes
      are:
      
      - address1
      - address2
      - city
      - companyName
      - countryCode
      - firstName
      - lastName
      - postalCode
      - postBox
      - stateCode


    **Parameters:**
    - address - the address to test.

    **Returns:**
    - true if the specified address is equivalent to
      this address, false otherwise.



---

### setAddress1(String)
- setAddress1(value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's first address.

    **Parameters:**
    - value - The value to set.


---

### setAddress2(String)
- setAddress2(value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's second address.

    **Parameters:**
    - value - The value to set.


---

### setCity(String)
- setCity(city: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Customer's City.

    **Parameters:**
    - city - the Customer's city to set.


---

### setCompanyName(String)
- setCompanyName(companyName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Customer's company name.

    **Parameters:**
    - companyName - the name of the company.


---

### setCountryCode(String)
- setCountryCode(countryCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Customer's country code.

    **Parameters:**
    - countryCode - the country code.


---

### setFirstName(String)
- setFirstName(firstName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Customer's first name.

    **Parameters:**
    - firstName - the customer's first  name to set.


---

### setJobTitle(String)
- setJobTitle(jobTitle: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's job title.

    **Parameters:**
    - jobTitle - The job title to set.


---

### setLastName(String)
- setLastName(lastName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's last name.

    **Parameters:**
    - lastName - The last name to set.


---

### setPhone(String)
- setPhone(phoneNumber: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's phone number. The length is restricted to 256 characters.

    **Parameters:**
    - phoneNumber - The phone number to set.


---

### setPostBox(String)
- setPostBox(postBox: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's post box.

    **Parameters:**
    - postBox - The post box to set.


---

### setPostalCode(String)
- setPostalCode(postalCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's postal code.

    **Parameters:**
    - postalCode - The postal code to set.


---

### setSaluation(String)
- ~~setSaluation(value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void~~
  - : Sets the customer's salutation.

    **Parameters:**
    - value - the customer's salutation.

    **Deprecated:**
**warning:** Use [setSalutation(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderAddress.md#setsalutationstring)

---

### setSalutation(String)
- setSalutation(value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's salutation.

    **Parameters:**
    - value - the customer's salutation.


---

### setSecondName(String)
- setSecondName(secondName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's second name.

    **Parameters:**
    - secondName - The second name to set.


---

### setStateCode(String)
- setStateCode(state: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's state.

    **Parameters:**
    - state - The state to set.


---

### setSuffix(String)
- setSuffix(suffix: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's suffix.

    **Parameters:**
    - suffix - The suffix to set.


---

### setSuite(String)
- setSuite(value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's suite. The length is restricted to 256 characters.

    **Parameters:**
    - value - the customer's suite.


---

### setTitle(String)
- setTitle(title: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's title.

    **Parameters:**
    - title - The title to set.


---


