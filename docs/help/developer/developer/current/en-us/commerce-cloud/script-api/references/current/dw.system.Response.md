---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3f3c01866d4e73b9b3ed1d6f58991a87065ad4d4706e4a05b7380fd5c956be3
title: Class Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.system.Response.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b54e19b6ce9c3027f4841ce5dde04e9f4d18022663c8eb3d18aced81702a9ced
products:
  - B2C Commerce
---

# Class Response

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.system.Response](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md)

Represents an HTTP response in Commerce Cloud Digital. An instance of this class is implicitly available within
Digital script under the variable "response". The Response object can be used to set cookies and specific HTTP
headers, for directly accessing the output stream or for sending redirects.



## Constant Summary

| Constant | Description |
| --- | --- |
| [ACCESS_CONTROL_ALLOW_CREDENTIALS](#access_control_allow_credentials): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Access-Control-Allow-Credentials" | An allowed header name constant for Access-Control-Allow-Credentials |
| [ACCESS_CONTROL_ALLOW_HEADERS](#access_control_allow_headers): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Access-Control-Allow-Headers" | An allowed header name constant for Access-Control-Allow-Headers |
| [ACCESS_CONTROL_ALLOW_METHODS](#access_control_allow_methods): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Access-Control-Allow-Methods" | An allowed header name constant for Access-Control-Allow-Methods |
| [ACCESS_CONTROL_ALLOW_ORIGIN](#access_control_allow_origin): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Access-Control-Allow-Origin" | An allowed header name constant for Access-Control-Allow-Origin |
| [ACCESS_CONTROL_EXPOSE_HEADERS](#access_control_expose_headers): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Access-Control-Expose-Headers" | An allowed header name constant for Access-Control-Expose-Headers |
| [ALLOW](#allow): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Allow" | An allowed header name constant for Allow |
| [CONTENT_DISPOSITION](#content_disposition): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Content-Disposition" | An allowed header name constant for Content-Disposition |
| [CONTENT_LANGUAGE](#content_language): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Content-Language" | An allowed header name constant for Content-Language |
| [CONTENT_LOCATION](#content_location): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Content-Location" | An allowed header name constant for Content-Location |
| [CONTENT_MD5](#content_md5): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Content-MD5" | An allowed header name constant for Content-MD5 |
| [CONTENT_SECURITY_POLICY](#content_security_policy): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Content-Security-Policy" | An allowed header name constant for Content-Security-Policy. |
| [CONTENT_SECURITY_POLICY_REPORT_ONLY](#content_security_policy_report_only): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Content-Security-Policy-Report-Only" | An allowed header name constant for Content-Security-Policy-Report-Only. |
| [CONTENT_TYPE](#content_type): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Content-Type" | An allowed header name constant for Content-Type |
| [CROSS_ORIGIN_EMBEDDER_POLICY](#cross_origin_embedder_policy): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Cross-Origin-Embedder-Policy" | An allowed header name constant for Cross-Origin-Embedder-Policy |
| [CROSS_ORIGIN_EMBEDDER_POLICY_REPORT_ONLY](#cross_origin_embedder_policy_report_only): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Cross-Origin-Embedder-Policy-Report-Only" | An allowed header name constant for Cross-Origin-Embedder-Policy-Report-Only. |
| [CROSS_ORIGIN_OPENER_POLICY](#cross_origin_opener_policy): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Cross-Origin-Opener-Policy" | An allowed header name constant for Cross-Origin-Opener-Policy |
| [CROSS_ORIGIN_OPENER_POLICY_REPORT_ONLY](#cross_origin_opener_policy_report_only): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Cross-Origin-Opener-Policy-Report-Only" | An allowed header name constant for Cross-Origin-Opener-Policy-Report-Only. |
| [CROSS_ORIGIN_RESOURCE_POLICY](#cross_origin_resource_policy): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Cross-Origin-Resource-Policy" | An allowed header name constant for Cross-Origin-Resource-Policy |
| [LINK](#link): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Link" | An allowed header name constant for Link |
| [LOCATION](#location): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Location" | An allowed header name constant for Location |
| [PERMISSIONS_POLICY](#permissions_policy): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Permissions-Policy" | An allowed header name constant for Permissions-Policy |
| [PLATFORM_FOR_PRIVACY_PREFERENCES_PROJECT](#platform_for_privacy_preferences_project): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "P3P" | An allowed header name constant for Platform for Privacy Preferences Project |
| [REFERRER_POLICY](#referrer_policy): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Referrer-Policy" | An allowed header name constant for Referrer-Policy |
| [REFRESH](#refresh): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Refresh" | An allowed header name constant for Refresh |
| [RETRY_AFTER](#retry_after): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Retry-After" | An allowed header name constant for Retry-After |
| [SERVICE_WORKER_ALLOWED](#service_worker_allowed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "service-worker-allowed" | An allowed header name constant for service-worker-allowed |
| [VARY](#vary): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Vary" | An allowed header name constant for Vary |
| [X_CONTENT_TYPE_OPTIONS](#x_content_type_options): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "X-Content-Type-Options" | An allowed header name constant for X-Content-Type-Options |
| [X_FRAME_OPTIONS](#x_frame_options): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "X-FRAME-OPTIONS" | An allowed header name constant for X-FRAME-OPTIONS. |
| [X_FRAME_OPTIONS_ALLOW_FROM](#x_frame_options_allow_from): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ALLOW-FROM" | An allowed value ALLOW-FROM for X-FRAME-OPTIONS |
| [X_FRAME_OPTIONS_DENY_VALUE](#x_frame_options_deny_value): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DENY" | An allowed value DENY for X-FRAME-OPTIONS |
| [X_FRAME_OPTIONS_SAMEORIGIN_VALUE](#x_frame_options_sameorigin_value): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SAMEORIGIN" | An allowed value SAME-ORIGIN value for X-FRAME-OPTIONS |
| [X_ROBOTS_TAG](#x_robots_tag): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "X-Robots-Tag" | An allowed header name constant for X-Robots-Tag |
| [X_XSS_PROTECTION](#x_xss_protection): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "X-XSS-Protection" | An allowed header name constant for X-XSS-Protection |

## Property Summary

| Property | Description |
| --- | --- |
| [writer](#writer): [PrintWriter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.PrintWriter.md) `(read-only)` | Returns a print writer which can be used to print content directly to the response. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [addHttpCookie](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#addhttpcookiecookie)([Cookie](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.Cookie.md)) | Adds the specified cookie to the outgoing response. |
| [addHttpHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#addhttpheaderstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Adds a response header with the given name and value. |
| [containsHttpHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#containshttpheaderstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Checks whether the response message header has a field with the specified name. |
| [getWriter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#getwriter)() | Returns a print writer which can be used to print content directly to the response. |
| [redirect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#redirecturl)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)) | Sends a temporary redirect response (HTTP status 302) to the client for the specified redirect location URL. |
| [redirect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#redirecturl-number)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sends a redirect response with the given status to the client for the specified redirect location URL. |
| [redirect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#redirecturlredirect)([URLRedirect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLRedirect.md)) | Sends a redirect response with the given status to the client for the specified redirect location URL. |
| [redirect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#redirectstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sends a temporary redirect response (HTTP status 302) to the client for the specified redirect location URL. |
| [redirect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#redirectstring-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sends a redirect response with the given status to the client for the specified redirect location URL. |
| [setBuffered](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#setbufferedboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Sets whether the output should be buffered or streamed directly to the client. |
| [setContentType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#setcontenttypestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the content type for this response. |
| [setExpires](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#setexpiresdate)([Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)) | Convenience method for [setExpires(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#setexpiresnumber) which takes a Date object. |
| [setExpires](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#setexpiresnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the cache expiration time for the response. |
| [setHttpHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#sethttpheaderstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Adds a response header with the given name and value. |
| [setStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#setstatusnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the HTTP response code. |
| [setVaryBy](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#setvarybystring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Marks the response as personalized with the given variant identifier. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### ACCESS_CONTROL_ALLOW_CREDENTIALS

- ACCESS_CONTROL_ALLOW_CREDENTIALS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Access-Control-Allow-Credentials"
  - : An allowed header name constant for Access-Control-Allow-Credentials


---

### ACCESS_CONTROL_ALLOW_HEADERS

- ACCESS_CONTROL_ALLOW_HEADERS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Access-Control-Allow-Headers"
  - : An allowed header name constant for Access-Control-Allow-Headers


---

### ACCESS_CONTROL_ALLOW_METHODS

- ACCESS_CONTROL_ALLOW_METHODS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Access-Control-Allow-Methods"
  - : An allowed header name constant for Access-Control-Allow-Methods


---

### ACCESS_CONTROL_ALLOW_ORIGIN

- ACCESS_CONTROL_ALLOW_ORIGIN: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Access-Control-Allow-Origin"
  - : An allowed header name constant for Access-Control-Allow-Origin


---

### ACCESS_CONTROL_EXPOSE_HEADERS

- ACCESS_CONTROL_EXPOSE_HEADERS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Access-Control-Expose-Headers"
  - : An allowed header name constant for Access-Control-Expose-Headers


---

### ALLOW

- ALLOW: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Allow"
  - : An allowed header name constant for Allow


---

### CONTENT_DISPOSITION

- CONTENT_DISPOSITION: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Content-Disposition"
  - : An allowed header name constant for Content-Disposition


---

### CONTENT_LANGUAGE

- CONTENT_LANGUAGE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Content-Language"
  - : An allowed header name constant for Content-Language


---

### CONTENT_LOCATION

- CONTENT_LOCATION: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Content-Location"
  - : An allowed header name constant for Content-Location


---

### CONTENT_MD5

- CONTENT_MD5: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Content-MD5"
  - : An allowed header name constant for Content-MD5


---

### CONTENT_SECURITY_POLICY

- CONTENT_SECURITY_POLICY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Content-Security-Policy"
  - : An allowed header name constant for Content-Security-Policy.
      
      
      Note: The Commerce Cloud platform can override this header for tools like the Storefront Toolkit.



---

### CONTENT_SECURITY_POLICY_REPORT_ONLY

- CONTENT_SECURITY_POLICY_REPORT_ONLY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Content-Security-Policy-Report-Only"
  - : An allowed header name constant for Content-Security-Policy-Report-Only.
      
      
      You can set this response header only for storefront requests. Report recipient can't be a B2C Commerce system.



---

### CONTENT_TYPE

- CONTENT_TYPE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Content-Type"
  - : An allowed header name constant for Content-Type


---

### CROSS_ORIGIN_EMBEDDER_POLICY

- CROSS_ORIGIN_EMBEDDER_POLICY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Cross-Origin-Embedder-Policy"
  - : An allowed header name constant for Cross-Origin-Embedder-Policy


---

### CROSS_ORIGIN_EMBEDDER_POLICY_REPORT_ONLY

- CROSS_ORIGIN_EMBEDDER_POLICY_REPORT_ONLY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Cross-Origin-Embedder-Policy-Report-Only"
  - : An allowed header name constant for Cross-Origin-Embedder-Policy-Report-Only.
      
      
      You can set this response header only for storefront requests. Report recipient can't be a B2C Commerce system.



---

### CROSS_ORIGIN_OPENER_POLICY

- CROSS_ORIGIN_OPENER_POLICY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Cross-Origin-Opener-Policy"
  - : An allowed header name constant for Cross-Origin-Opener-Policy


---

### CROSS_ORIGIN_OPENER_POLICY_REPORT_ONLY

- CROSS_ORIGIN_OPENER_POLICY_REPORT_ONLY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Cross-Origin-Opener-Policy-Report-Only"
  - : An allowed header name constant for Cross-Origin-Opener-Policy-Report-Only.
      
      
      You can set this response header only for storefront requests. Report recipient can't be a B2C Commerce system.



---

### CROSS_ORIGIN_RESOURCE_POLICY

- CROSS_ORIGIN_RESOURCE_POLICY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Cross-Origin-Resource-Policy"
  - : An allowed header name constant for Cross-Origin-Resource-Policy


---

### LINK

- LINK: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Link"
  - : An allowed header name constant for Link


---

### LOCATION

- LOCATION: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Location"
  - : An allowed header name constant for Location


---

### PERMISSIONS_POLICY

- PERMISSIONS_POLICY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Permissions-Policy"
  - : An allowed header name constant for Permissions-Policy


---

### PLATFORM_FOR_PRIVACY_PREFERENCES_PROJECT

- PLATFORM_FOR_PRIVACY_PREFERENCES_PROJECT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "P3P"
  - : An allowed header name constant for Platform for Privacy Preferences Project


---

### REFERRER_POLICY

- REFERRER_POLICY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Referrer-Policy"
  - : An allowed header name constant for Referrer-Policy


---

### REFRESH

- REFRESH: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Refresh"
  - : An allowed header name constant for Refresh


---

### RETRY_AFTER

- RETRY_AFTER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Retry-After"
  - : An allowed header name constant for Retry-After


---

### SERVICE_WORKER_ALLOWED

- SERVICE_WORKER_ALLOWED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "service-worker-allowed"
  - : An allowed header name constant for service-worker-allowed


---

### VARY

- VARY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Vary"
  - : An allowed header name constant for Vary


---

### X_CONTENT_TYPE_OPTIONS

- X_CONTENT_TYPE_OPTIONS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "X-Content-Type-Options"
  - : An allowed header name constant for X-Content-Type-Options


---

### X_FRAME_OPTIONS

- X_FRAME_OPTIONS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "X-FRAME-OPTIONS"
  - : An allowed header name constant for X-FRAME-OPTIONS.
      
      
      Note: The Commerce Cloud platform can override this header for tools like the Storefront Toolkit.



---

### X_FRAME_OPTIONS_ALLOW_FROM

- X_FRAME_OPTIONS_ALLOW_FROM: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ALLOW-FROM"
  - : An allowed value ALLOW-FROM for X-FRAME-OPTIONS


---

### X_FRAME_OPTIONS_DENY_VALUE

- X_FRAME_OPTIONS_DENY_VALUE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DENY"
  - : An allowed value DENY for X-FRAME-OPTIONS


---

### X_FRAME_OPTIONS_SAMEORIGIN_VALUE

- X_FRAME_OPTIONS_SAMEORIGIN_VALUE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SAMEORIGIN"
  - : An allowed value SAME-ORIGIN value for X-FRAME-OPTIONS


---

### X_ROBOTS_TAG

- X_ROBOTS_TAG: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "X-Robots-Tag"
  - : An allowed header name constant for X-Robots-Tag


---

### X_XSS_PROTECTION

- X_XSS_PROTECTION: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "X-XSS-Protection"
  - : An allowed header name constant for X-XSS-Protection


---

## Property Details

### writer
- writer: [PrintWriter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.PrintWriter.md) `(read-only)`
  - : Returns a print writer which can be used to print content directly to the response.


---

## Method Details

### addHttpCookie(Cookie)
- addHttpCookie(cookie: [Cookie](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.Cookie.md)): void
  - : Adds the specified cookie to the outgoing response. This method can be called multiple times to set more than one
      cookie. If a cookie with the same cookie name, domain and path is set multiple times for the same response, only
      the last set cookie with this name is sent to the client. This method can be used to set, update or delete
      cookies at the client. If the cookie doesn't exist at the client, it is set initially. If a cookie with the same
      name, domain and path already exists at the client, it is updated. A cookie can be deleted at the client by
      submitting a cookie with the maxAge attribute set to 0 (see `Cookie.setMaxAge()
       ` for more information).
      
      
      ```
      _Example, how a cookie can be deleted at the client:_
      
      var cookie : Cookie = new Cookie("SomeName", "Simple Value");
      
      cookie.setMaxAge(0);
      
      response.addHttpCookie(cookie);
      ```
      
      
      You can't set a cookie's SameSite attribute using the API. The server sets SameSite to None if either the
      developer sets the cookie's Secure flag or the global security preference Enforce HTTPS is enabled, in which case
      the Secure flag is also set. Otherwise, the server doesn't set the SameSite attribute and the browser uses its
      own default SameSite setting. The SameSite attribute is not sent with a cookie if the server detects that the
      client doesn't correctly interpret the attribute.


    **Parameters:**
    - cookie - a Cookie object


---

### addHttpHeader(String, String)
- addHttpHeader(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Adds a response header with the given name and value. This method allows response headers to have multiple
      values.
      
      
      For public headers, only the names listed in the "Constants" section are allowed. Custom header names must begin
      with the prefix "X-SF-CC-" and can contain only alphanumeric characters, dash, and underscore.


    **Parameters:**
    - name - the name to use for the response header.
    - value - the value to use.


---

### containsHttpHeader(String)
- containsHttpHeader(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Checks whether the response message header has a field with the specified name.

    **Parameters:**
    - name - the name to use.


---

### getWriter()
- getWriter(): [PrintWriter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.PrintWriter.md)
  - : Returns a print writer which can be used to print content directly to the response.


---

### redirect(URL)
- redirect(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)): void
  - : Sends a temporary redirect response (HTTP status 302) to the client for the specified redirect location URL.

    **Parameters:**
    - url - the URL object for the target location, must be not null


---

### redirect(URL, Number)
- redirect(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), status: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sends a redirect response with the given status to the client for the specified redirect location URL.

    **Parameters:**
    - url - the URL object with the redirect location, must be not null
    - status - the status code for this redirect, must be 301, 302 or 307


---

### redirect(URLRedirect)
- redirect(redirect: [URLRedirect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLRedirect.md)): void
  - : Sends a redirect response with the given status to the client for the specified redirect location URL.

    **Parameters:**
    - redirect - the URLRedirect object with the location and status, must be not null


---

### redirect(String)
- redirect(location: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sends a temporary redirect response (HTTP status 302) to the client for the specified redirect location URL. The
      target location must be a relative or an absolute URL.


    **Parameters:**
    - location - the target location as a string, must be not empty


---

### redirect(String, Number)
- redirect(location: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), status: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sends a redirect response with the given status to the client for the specified redirect location URL.

    **Parameters:**
    - location - the redirect location, must be not empty
    - status - the status code for this redirect, must be 301, 302 or 307


---

### setBuffered(Boolean)
- setBuffered(buffered: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Sets whether the output should be buffered or streamed directly to the client. By default, buffering is enabled.
      The mode can only be changed before anything has been written to the response. Switching buffering off and using
      streaming mode is recommended for sending large responses.


    **Parameters:**
    - buffered - if true, buffering is used, if false the response will be streamed


---

### setContentType(String)
- setContentType(contentType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the content type for this response. This method may only be called before any output is written to the
      response.


    **Parameters:**
    - contentType - the MIME type of the content, like "text/html", "application/json" etc.


---

### setExpires(Date)
- setExpires(expires: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)): void
  - : Convenience method for [setExpires(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#setexpiresnumber) which takes a Date object.

    **Parameters:**
    - expires - a Date object.


---

### setExpires(Number)
- setExpires(expires: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the cache expiration time for the response. The response will only be cached if caching was not disabled
      previously. By default, responses are not cached. This method can be called multiple times during request
      processing. If caching is enabled, the lowest expiration time, resulting from the invocations of the method
      becomes the cache expiration time. This is only used for HTTP requests. Streamed responses cannot be cached. This
      method is an alternative for setting the cache time using the <iscache> tag in ISML templates.


    **Parameters:**
    - expires - the expiration time in milliseconds since January 1, 1970, 00:00:00 GMT


---

### setHttpHeader(String, String)
- setHttpHeader(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Adds a response header with the given name and value. If one or more value(s) have already been set, the new
      value overwrites the previous one. The [containsHttpHeader(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#containshttpheaderstring) method can be used to test for the
      presence of a header before setting its value.
      
      
      For public headers, only the names listed in the "Constants" section are allowed. Custom header names must begin
      with the prefix "X-SF-CC-" and can contain only alphanumeric characters, dash, and underscore.


    **Parameters:**
    - name - the name to use for the response header.
    - value - the value to use.


---

### setStatus(Number)
- setStatus(status: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the HTTP response code.

    **Parameters:**
    - status - a standard-conform HTTP status code, for example 200 for "OK"


---

### setVaryBy(String)
- setVaryBy(varyBy: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Marks the response as personalized with the given variant identifier. Commerce Cloud Digital identifies unique
      pages based on a combination of pricebook, promotion, sorting rule and A/B test segments, caches the different
      variants of the page, and then delivers the correct version to the user. If a page is personalized by means other
      than pricebook, promotion, sorting rule and A/B test, the page must not be cached, because the wrong variants of
      the page would be delivered to the user. For performance reasons, a page should only be marked as personalized if
      it really is. Otherwise, the performance can unnecessarily degrade.
      
      
      This method has the same effect as using <iscache varyby="price\_promotion" /> tag in an ISML template. Once
      the vary-by value was set, either using this method or by the <iscache> tag in a template, the entire
      response is treated as personalized.


    **Parameters:**
    - varyBy - the variation criteria, currently only "price\_promotion" is supported, any other value has no             effect


---


