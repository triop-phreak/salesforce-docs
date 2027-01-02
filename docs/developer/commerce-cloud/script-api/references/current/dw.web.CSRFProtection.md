---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86ec06cd80e89ae3a845745a6b27abdc4d524085a9a93e85358fda1a93be9f1a
title: Class CSRFProtection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.web.CSRFProtection.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.CSRFProtection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b438585b7d68479653b0fe42a42319bf3f95985a799968e93afc3c97c84a6e4
products:
  - B2C Commerce
---

# Class CSRFProtection

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.web.CSRFProtection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.CSRFProtection.md)

Used to generate and validate CSRF tokens. CSRFProtection allows
applications to protect themselves against CSRF attacks, using
synchronizer tokens, a best practice. Once created, these tokens
are tied to a user’s session and valid for 60 minutes.


Usage:

Adding CSRF token to forms:


```
//CSRF token generation
<form ... action="<protected location>">
  <input name="foo" value="bar">
  <input name="${dw.web.CSRFProtection.getTokenName()}"
            value="${dw.web.CSRFProtection.generateToken()">
</form>
```


Then, in scripts call:


```
dw.web.CSRFProtection.validateRequest();
```



## Property Summary

| Property | Description |
| --- | --- |
| [tokenName](#tokenname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the system generated CSRF token name. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [generateToken](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.CSRFProtection.md#generatetoken)() | Constructs a new unique CSRF token for this session. |
| static [getTokenName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.CSRFProtection.md#gettokenname)() | Returns the system generated CSRF token name. |
| static [validateRequest](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.CSRFProtection.md#validaterequest)() | Verifies that a client request contains a valid CSRF token, and that  the token has not expired. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### tokenName
- tokenName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the system generated CSRF token name. Currently, this name is not user configurable. Must be used for
      [validateRequest()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.CSRFProtection.md#validaterequest) to work



---

## Method Details

### generateToken()
- static generateToken(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Constructs a new unique CSRF token for this session.

    **Returns:**
    - a new CSRF token


---

### getTokenName()
- static getTokenName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the system generated CSRF token name. Currently, this name is not user configurable. Must be used for
      [validateRequest()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.CSRFProtection.md#validaterequest) to work


    **Returns:**
    - System-generated CSRF token parameter name


---

### validateRequest()
- static validateRequest(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Verifies that a client request contains a valid CSRF token, and that
      the token has not expired. Returns true if these conditions are met,
      and false otherwise


    **Returns:**
    - true if request contains a valid CSRF token, false otherwise


---


