---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 249cc2c92e3c712d984839d12a37db54dbffddb6be29e47cbb09fb74bb973320
title: Class Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.svc.Result.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 389dabed8282491150f848b84e7ef29afa997f6cf3fb3402da90dc2cc1b1eff7
products:
  - B2C Commerce
---

# Class Result

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.svc.Result](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md)

Represents the result of a service call.


## Constant Summary

| Constant | Description |
| --- | --- |
| [ERROR](#error): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ERROR" | Status indicating a general service error. |
| [OK](#ok): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "OK" | Status indicating a successful service call. |
| [SERVICE_UNAVAILABLE](#service_unavailable): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SERVICE_UNAVAILABLE" | Status indicating the service is unavailable. |
| [UNAVAILABLE_CIRCUIT_BROKEN](#unavailable_circuit_broken): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CIRCUIT_BROKEN" | Unavailable reason: No call was made because the circuit breaker prevented it. |
| [UNAVAILABLE_CONFIG_PROBLEM](#unavailable_config_problem): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CONFIG_PROBLEM" | Unavailable reason: No call was made because the service was not configured correctly. |
| [UNAVAILABLE_DISABLED](#unavailable_disabled): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DISABLED" | Unavailable reason: No call was made because the service is disabled. |
| [UNAVAILABLE_RATE_LIMITED](#unavailable_rate_limited): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "RATE_LIMITED" | Unavailable reason: No call was made because the rate limit was hit. |
| [UNAVAILABLE_TIMEOUT](#unavailable_timeout): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "TIMEOUT" | Unavailable reason: A real call was made but a timeout occurred. |

## Property Summary

| Property | Description |
| --- | --- |
| [error](#error): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns an error-specific code if applicable. |
| [errorMessage](#errormessage): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns an error message on a non-OK status. |
| [mockResult](#mockresult): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns the status of whether the response is the result of a "mock" service call. |
| [msg](#msg): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns an extra error message on failure (if any). |
| [object](#object): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) `(read-only)` | Returns the actual object returned by the service when the status is OK. |
| [ok](#ok): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns the status of whether the service call was successful. |
| [status](#status): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the status. |
| [unavailableReason](#unavailablereason): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the reason the status is SERVICE\_UNAVAILABLE. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [Result](#result)() | Constructs a new result instance. |

## Method Summary

| Method | Description |
| --- | --- |
| [getError](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#geterror)() | Returns an error-specific code if applicable. |
| [getErrorMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#geterrormessage)() | Returns an error message on a non-OK status. |
| [getMsg](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#getmsg)() | Returns an extra error message on failure (if any). |
| [getObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#getobject)() | Returns the actual object returned by the service when the status is OK. |
| [getStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#getstatus)() | Returns the status. |
| [getUnavailableReason](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#getunavailablereason)() | Returns the reason the status is SERVICE\_UNAVAILABLE. |
| [isMockResult](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#ismockresult)() | Returns the status of whether the response is the result of a "mock" service call. |
| [isOk](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#isok)() | Returns the status of whether the service call was successful. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#tostring)() | Returns a string representation of the result. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### ERROR

- ERROR: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ERROR"
  - : Status indicating a general service error.


---

### OK

- OK: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "OK"
  - : Status indicating a successful service call.


---

### SERVICE_UNAVAILABLE

- SERVICE_UNAVAILABLE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SERVICE_UNAVAILABLE"
  - : Status indicating the service is unavailable. This includes timeouts, rate limits, and remote server issues.


---

### UNAVAILABLE_CIRCUIT_BROKEN

- UNAVAILABLE_CIRCUIT_BROKEN: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CIRCUIT_BROKEN"
  - : Unavailable reason: No call was made because the circuit breaker prevented it.


---

### UNAVAILABLE_CONFIG_PROBLEM

- UNAVAILABLE_CONFIG_PROBLEM: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CONFIG_PROBLEM"
  - : Unavailable reason: No call was made because the service was not configured correctly.


---

### UNAVAILABLE_DISABLED

- UNAVAILABLE_DISABLED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DISABLED"
  - : Unavailable reason: No call was made because the service is disabled.


---

### UNAVAILABLE_RATE_LIMITED

- UNAVAILABLE_RATE_LIMITED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "RATE_LIMITED"
  - : Unavailable reason: No call was made because the rate limit was hit.


---

### UNAVAILABLE_TIMEOUT

- UNAVAILABLE_TIMEOUT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "TIMEOUT"
  - : Unavailable reason: A real call was made but a timeout occurred.


---

## Property Details

### error
- error: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns an error-specific code if applicable. For example, this is the HTTP response code for an
      [HTTPService](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.HTTPService.md).



---

### errorMessage
- errorMessage: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns an error message on a non-OK status.


---

### mockResult
- mockResult: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns the status of whether the response is the result of a "mock" service call.


---

### msg
- msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns an extra error message on failure (if any).


---

### object
- object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) `(read-only)`
  - : Returns the actual object returned by the service when the status is OK.


---

### ok
- ok: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns the status of whether the service call was successful.


---

### status
- status: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the status. This is "OK" on success. Failure codes include "ERROR" and "SERVICE\_UNAVAILABLE".
      
      
      If the status is "SERVICE\_UNAVAILABLE", then the unavailableReason is guaranteed to be non-null.


    **See Also:**
    - [OK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#ok)
    - [ERROR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#error)
    - [SERVICE_UNAVAILABLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#service_unavailable)


---

### unavailableReason
- unavailableReason: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the reason the status is SERVICE\_UNAVAILABLE.

    **See Also:**
    - [UNAVAILABLE_TIMEOUT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#unavailable_timeout)
    - [UNAVAILABLE_CIRCUIT_BROKEN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#unavailable_circuit_broken)
    - [UNAVAILABLE_RATE_LIMITED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#unavailable_rate_limited)
    - [UNAVAILABLE_DISABLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#unavailable_disabled)
    - [UNAVAILABLE_CONFIG_PROBLEM](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#unavailable_config_problem)


---

## Constructor Details

### Result()
- Result()
  - : Constructs a new result instance.


---

## Method Details

### getError()
- getError(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns an error-specific code if applicable. For example, this is the HTTP response code for an
      [HTTPService](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.HTTPService.md).


    **Returns:**
    - Error-specific code (if applicable).


---

### getErrorMessage()
- getErrorMessage(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns an error message on a non-OK status.

    **Returns:**
    - Error message.


---

### getMsg()
- getMsg(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns an extra error message on failure (if any).

    **Returns:**
    - Error message, or null.


---

### getObject()
- getObject(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the actual object returned by the service when the status is OK.

    **Returns:**
    - Object returned by the service.


---

### getStatus()
- getStatus(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the status. This is "OK" on success. Failure codes include "ERROR" and "SERVICE\_UNAVAILABLE".
      
      
      If the status is "SERVICE\_UNAVAILABLE", then the unavailableReason is guaranteed to be non-null.


    **Returns:**
    - Status code.

    **See Also:**
    - [OK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#ok)
    - [ERROR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#error)
    - [SERVICE_UNAVAILABLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#service_unavailable)


---

### getUnavailableReason()
- getUnavailableReason(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the reason the status is SERVICE\_UNAVAILABLE.

    **Returns:**
    - Unavailable reason code, or null if the status is not SERVICE\_UNAVAILABLE.

    **See Also:**
    - [UNAVAILABLE_TIMEOUT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#unavailable_timeout)
    - [UNAVAILABLE_CIRCUIT_BROKEN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#unavailable_circuit_broken)
    - [UNAVAILABLE_RATE_LIMITED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#unavailable_rate_limited)
    - [UNAVAILABLE_DISABLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#unavailable_disabled)
    - [UNAVAILABLE_CONFIG_PROBLEM](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md#unavailable_config_problem)


---

### isMockResult()
- isMockResult(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns the status of whether the response is the result of a "mock" service call.

    **Returns:**
    - true if this was a mock service call, false otherwise.


---

### isOk()
- isOk(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns the status of whether the service call was successful.

    **Returns:**
    - true on success, false otherwise.


---

### toString()
- toString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a string representation of the result.

    **Returns:**
    - a string representation of the result.


---


