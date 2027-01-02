---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea8924e1f70ceed335e789171db5eeef58c477aaf3f6fa2737187d11d4c514a9
title: Class RESTResponseMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.system.RESTResponseMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTResponseMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cfc01cfef7a511a86c283be2f1158d9c380fc4a5c8d65b316eb36c0a07f0ffd
products:
  - B2C Commerce
---

# Class RESTResponseMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.system.RESTResponseMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTResponseMgr.md)

This class provides helper methods for creating REST error and success responses. It is mainly intended to be used to
build Custom REST APIs. But, any controller implementation planning to provide REST-like responses can use these
methods. If these methods are being used in the controllers, note that a few defaults like URL prefix for
`type` in `createError` methods will correspond to Custom REST APIs.



## Constructor Summary

| Constructor | Description |
| --- | --- |
| [RESTResponseMgr](#restresponsemgr)() |  |

## Method Summary

| Method | Description |
| --- | --- |
| static [createEmptySuccess](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTResponseMgr.md#createemptysuccessnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Constructs a new [RESTSuccessResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTSuccessResponse.md) object. |
| static [createError](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTResponseMgr.md#createerrornumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Constructs a new [RESTErrorResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTErrorResponse.md) object. |
| static [createError](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTResponseMgr.md#createerrornumber-string)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Constructs a new [RESTErrorResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTErrorResponse.md) object. |
| static [createError](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTResponseMgr.md#createerrornumber-string-string)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Constructs a new [RESTErrorResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTErrorResponse.md) object. |
| static [createError](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTResponseMgr.md#createerrornumber-string-string-string)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Constructs a new [RESTErrorResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTErrorResponse.md) object. |
| static [createScapiRemoteInclude](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTResponseMgr.md#createscapiremoteincludestring-string-string-string-urlparameter)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [URLParameter...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLParameter.md)) | Constructs a new [RemoteInclude](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RemoteInclude.md) object specific for the SCAPI include path. |
| static [createStorefrontControllerRemoteInclude](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTResponseMgr.md#createstorefrontcontrollerremoteincludeurlaction-urlparameter)([URLAction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLAction.md), [URLParameter...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLParameter.md)) | Constructs a new [RemoteInclude](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RemoteInclude.md) object specific for the Storefront Controller include path. |
| static [createSuccess](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTResponseMgr.md#createsuccessobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Constructs a new [RESTSuccessResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTSuccessResponse.md) object. |
| static [createSuccess](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTResponseMgr.md#createsuccessobject-number)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Constructs a new [RESTSuccessResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTSuccessResponse.md) object. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### RESTResponseMgr()
- RESTResponseMgr()
  - : 


---

## Method Details

### createEmptySuccess(Number)
- static createEmptySuccess(statusCode: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [RESTSuccessResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTSuccessResponse.md)
  - : Constructs a new [RESTSuccessResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTSuccessResponse.md) object. This method is to be used in scenarios where response body
      is not expected (e.g. statusCode is 204).


    **Parameters:**
    - statusCode - The http status code of the response. The statusCode parameter should conform to RFC standards             for a success.

    **Returns:**
    - A new [RESTSuccessResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTSuccessResponse.md) object.

    **Throws:**
    - IllegalArgumentException - If the statusCode is not in the (100..299) range.


---

### createError(Number)
- static createError(statusCode: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [RESTErrorResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTErrorResponse.md)
  - : Constructs a new [RESTErrorResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTErrorResponse.md) object. This method should be used when you have just the statusCode
      of the error and want the type of error to be inferred.
      
      
      'type' of the error is inferred from the status code as follows: 
      
      
      - `400`- `bad-request`
      - `401`- `unauthorized`
      - `403`- `forbidden`
      - `404`- `resource-not-found`
      - `409`- `conflict`
      - `412`- `precondition-failed`
      - `429`- `too-many-requests`
      - `500`- `internal-server-error`
      - `default`- `about:blank`


    **Parameters:**
    - statusCode - The error code of the response. The statusCode parameter should conform to RFC standards for an             error.

    **Returns:**
    - A new [RESTErrorResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTErrorResponse.md) object.

    **Throws:**
    - IllegalArgumentException - If the statusCode is not in the (400..599) range.


---

### createError(Number, String)
- static createError(statusCode: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), type: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [RESTErrorResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTErrorResponse.md)
  - : Constructs a new [RESTErrorResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTErrorResponse.md) object. This method should be used when you want to omit 'title' and
      'detail' of the error. With this method, custom error codes and types apart from the standard ones can be
      constructed.


    **Parameters:**
    - statusCode - The error code of the response. The statusCode parameter should conform to RFC standards for an             error.
    - type - Type of the error according to RFC 9457. We enforce the following restrictions on top of the RFC:                          <li>If the provided type is not an absolute URL, it will be prepended with             `https://api.commercecloud.salesforce.com/documentation/error/v1/custom-errors/`.</li>             <li>Custom error types are not allowed to have SYSTEM error type prefix:             `https://api.commercecloud.salesforce.com/documentation/error/v1/errors/`.</li>             </ul>

    **Returns:**
    - A new [RESTErrorResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTErrorResponse.md) object.

    **Throws:**
    - IllegalArgumentException - If the statusCode is not in the (400..599) range or if the error type is not a              valid URI or conflicts with the SYSTEM error type namespace.


---

### createError(Number, String, String)
- static createError(statusCode: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), type: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), title: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [RESTErrorResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTErrorResponse.md)
  - : Constructs a new [RESTErrorResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTErrorResponse.md) object. This method should be used when you want to omit 'detail' of
      the error but want to have valid 'statusCode', 'type' and 'title'.


    **Parameters:**
    - statusCode - The error code of the response. The statusCode parameter should conform to RFC standards for an             error.
    - type - Type of the error according to RFC 9457. We enforce the following restrictions on top of the RFC:                          <li>If the provided type is not an absolute URL, it will be prepended with             `https://api.commercecloud.salesforce.com/documentation/error/v1/custom-errors/`.</li>             <li>Custom error types are not allowed to have SYSTEM error type prefix:             `https://api.commercecloud.salesforce.com/documentation/error/v1/errors/`.</li>             </ul>
    - title - Human-readable summary of the error type.

    **Returns:**
    - A new [RESTErrorResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTErrorResponse.md) object.

    **Throws:**
    - IllegalArgumentException - If the statusCode is not in the (400..599) range or if the error type is not a              valid URI or conflicts with SYSTEM error type namespace.


---

### createError(Number, String, String, String)
- static createError(statusCode: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), type: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), title: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), detail: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [RESTErrorResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTErrorResponse.md)
  - : Constructs a new [RESTErrorResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTErrorResponse.md) object. This method can be used to construct error responses with
      valid 'statusCode', 'type', 'title' and 'detail'. If you want to omit title or detail, you can pass in
      `null`.


    **Parameters:**
    - statusCode - The error code of the response. The statusCode parameter should conform to RFC standards for an             error.
    - type - Type of the error according to RFC 9457. We enforce the following restrictions on top of the RFC:                          <li>If the provided type is not an absolute URL, it will be prepended with             `https://api.commercecloud.salesforce.com/documentation/error/v1/custom-errors/`.</li>             <li>Custom error types are not allowed to have SYSTEM error type prefix:             `https://api.commercecloud.salesforce.com/documentation/error/v1/errors/`.</li>             </ul>
    - title - Human-readable summary of the error type.
    - detail - Human-readable explanation of the specific occurrence of the error.

    **Returns:**
    - A new [RESTErrorResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTErrorResponse.md) object.

    **Throws:**
    - IllegalArgumentException - If the statusCode is not in the (400..599) range or if the error type is not a              valid URI or conflicts with SYSTEM error type namespace.


---

### createScapiRemoteInclude(String, String, String, String, URLParameter...)
- static createScapiRemoteInclude(apiFamily: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), apiName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), apiVersion: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), resourcePath: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), params: [URLParameter...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLParameter.md)): [RemoteInclude](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RemoteInclude.md)
  - : Constructs a new [RemoteInclude](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RemoteInclude.md) object specific for the SCAPI include path.
      Usage:
      SCAPI remote include URL have following form:
      
      ```
      BASE_PATH/{apiFamily}/{apiName}/{apiVersion}/organizations/ORG_ID/{resourcePath}[?params]
      ```
      
      For the given SCAPI resource path:
      
      ```
      BASE_PATH/product/shopper-products/v1/organizations/ORG_ID/categories/root?siteId=YourShopHere
      ```
      
      RemoteInclude object can be constructed in a script like following:
      
      ```
      let include = dw.system.RESTResponseMgr.createScapiRemoteInclude("product", "shopper-products", "v1", "categories/root",
          dw.web.URLParameter("siteId", "YourShopHere"));
      ```
      
      Please notice that **'BASE\_PATH'** and **'ORG\_ID'** are automatically resolved.


    **Parameters:**
    - apiFamily - an API Family name. **Example:** 'product'.
    - apiName - an API Name. **Example:** 'shopper-products'.
    - apiVersion - an API Version. **Example:** 'v1'.
    - resourcePath - a Resource path. **Example:** 'categories/root'
    - params - a query parameters _(optional)_

    **Returns:**
    - a new instance of [RemoteInclude](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RemoteInclude.md).


---

### createStorefrontControllerRemoteInclude(URLAction, URLParameter...)
- static createStorefrontControllerRemoteInclude(action: [URLAction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLAction.md), params: [URLParameter...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLParameter.md)): [RemoteInclude](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RemoteInclude.md)
  - : Constructs a new [RemoteInclude](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RemoteInclude.md) object specific for the Storefront Controller include path.

    **Parameters:**
    - action - a container to specify target controller. Hostnames in URL actions are ignored.
    - params - a query parameters _(optional)_.

    **Returns:**
    - a new instance of [RemoteInclude](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RemoteInclude.md).


---

### createSuccess(Object)
- static createSuccess(body: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [RESTSuccessResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTSuccessResponse.md)
  - : Constructs a new [RESTSuccessResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTSuccessResponse.md) object. HTTP status code of the response will be defaulted to 200.

    **Parameters:**
    - body - The body of the successful response. This should always be a valid JavaScript JSON object.

    **Returns:**
    - A new [RESTSuccessResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTSuccessResponse.md) object.


---

### createSuccess(Object, Number)
- static createSuccess(body: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), statusCode: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [RESTSuccessResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTSuccessResponse.md)
  - : Constructs a new [RESTSuccessResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTSuccessResponse.md) object.

    **Parameters:**
    - body - The body of the successful response. This should always be a valid JavaScript JSON object.
    - statusCode - The http status code of the response. The statusCode parameter should conform to RFC standards             for a success.

    **Returns:**
    - A new [RESTSuccessResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.RESTSuccessResponse.md) object.

    **Throws:**
    - IllegalArgumentException - If the statusCode is not in the (100..299) range.


---


