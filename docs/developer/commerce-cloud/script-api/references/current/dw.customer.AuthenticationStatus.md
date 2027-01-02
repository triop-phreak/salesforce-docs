---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7e0e6d37987fe817f29c511e48924df7d1fc984600d616cf61fa3724d9b5015
title: Class AuthenticationStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.customer.AuthenticationStatus.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AuthenticationStatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41d60d4fabfbb660599240232b4944ca0c7cd070e0efbfc4d168018507d5869a
products:
  - B2C Commerce
---

# Class AuthenticationStatus

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.customer.AuthenticationStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AuthenticationStatus.md)

Holds the status of an authentication process.


## Constant Summary

| Constant | Description |
| --- | --- |
| [AUTH_OK](#auth_ok): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "AUTH_OK" | Authentication was successful |
| [ERROR_CUSTOMER_DISABLED](#error_customer_disabled): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ERROR_CUSTOMER_DISABLED" | customer could be found, but is disabled. |
| [ERROR_CUSTOMER_LOCKED](#error_customer_locked): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ERROR_CUSTOMER_LOCKED" | customer could be found, but is locked (too many failed login attempts). |
| [ERROR_CUSTOMER_NOT_FOUND](#error_customer_not_found): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ERROR_CUSTOMER_NOT_FOUND" | customer could not be found |
| [ERROR_PASSWORD_EXPIRED](#error_password_expired): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ERROR_PASSWORD_EXPIRED" | Password does match, but is expired. |
| [ERROR_PASSWORD_MISMATCH](#error_password_mismatch): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ERROR_PASSWORD_MISMATCH" | the used password is not correct |
| [ERROR_UNKNOWN](#error_unknown): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ERROR_UNKNOWN" | Any other error |

## Property Summary

| Property | Description |
| --- | --- |
| [authenticated](#authenticated): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | checks whether the authentication was successful or not |
| [customer](#customer): [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md) `(read-only)` | The customer, corresponding to the login used during authentication. |
| [status](#status): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | the status code (see the constants above) |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getCustomer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AuthenticationStatus.md#getcustomer)() | The customer, corresponding to the login used during authentication. |
| [getStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AuthenticationStatus.md#getstatus)() | the status code (see the constants above) |
| [isAuthenticated](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AuthenticationStatus.md#isauthenticated)() | checks whether the authentication was successful or not |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### AUTH_OK

- AUTH_OK: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "AUTH_OK"
  - : Authentication was successful


---

### ERROR_CUSTOMER_DISABLED

- ERROR_CUSTOMER_DISABLED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ERROR_CUSTOMER_DISABLED"
  - : customer could be found, but is disabled. Password was not verified.


---

### ERROR_CUSTOMER_LOCKED

- ERROR_CUSTOMER_LOCKED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ERROR_CUSTOMER_LOCKED"
  - : customer could be found, but is locked (too many failed login attempts). Password was verified before.


---

### ERROR_CUSTOMER_NOT_FOUND

- ERROR_CUSTOMER_NOT_FOUND: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ERROR_CUSTOMER_NOT_FOUND"
  - : customer could not be found


---

### ERROR_PASSWORD_EXPIRED

- ERROR_PASSWORD_EXPIRED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ERROR_PASSWORD_EXPIRED"
  - : Password does match, but is expired.


---

### ERROR_PASSWORD_MISMATCH

- ERROR_PASSWORD_MISMATCH: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ERROR_PASSWORD_MISMATCH"
  - : the used password is not correct


---

### ERROR_UNKNOWN

- ERROR_UNKNOWN: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ERROR_UNKNOWN"
  - : Any other error


---

## Property Details

### authenticated
- authenticated: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : checks whether the authentication was successful or not


---

### customer
- customer: [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md) `(read-only)`
  - : The customer, corresponding to the login used during authentication. This customer is not logged in after authentication.


---

### status
- status: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : the status code (see the constants above)


---

## Method Details

### getCustomer()
- getCustomer(): [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md)
  - : The customer, corresponding to the login used during authentication. This customer is not logged in after authentication.

    **Returns:**
    - the customer described by the login


---

### getStatus()
- getStatus(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : the status code (see the constants above)

    **Returns:**
    - the status code


---

### isAuthenticated()
- isAuthenticated(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : checks whether the authentication was successful or not

    **Returns:**
    - the when the authentication was successful


---


