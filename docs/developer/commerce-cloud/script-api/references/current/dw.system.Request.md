---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce3ba9d0c52b1dcd068774f3de5fad4ddc57be1a44695f3fd8002f6af1f040b7
title: Class Request
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.system.Request.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bcfa4e8b9c609d0c941b2f3613de6272b75bf989d8c96b10517e28c28b530ba
products:
  - B2C Commerce
---

# Class Request

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.system.Request](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md)

Represents a request in Commerce Cloud Digital. Each pipeline dictionary contains a CurrentRequest object, which is of
type dw.system.Request. Most requests are HTTP requests, so you can use this object to get information about the HTTP
request, such as the HTTP headers. You can also get a list of cookies, if any, associated with the request. If the
request is issued from a job, the request is not an HTTP request, so HTTP-related methods return null.



## Property Summary

| Property | Description |
| --- | --- |
| [SCAPI](#scapi): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns whether the request originated in SCAPI. |
| [SCAPIPathParameters](#scapipathparameters): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)` | Returns a map containing all path parameters of current SCAPI request in the following way:  <ul>  <li>keys: path parameter names from path pattern</li>  <li>values: corresponding path parameter values from current request</li>  </ul>   Returns null if [isSCAPI()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#isscapi) returns false i.e. |
| [SCAPIPathPattern](#scapipathpattern): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the SCAPI path pattern in the following way:   <ul>  <li>The first three segments `/api-family/api-name/version` with concrete values.</li>  <li>The /organizations part with the path parameter name `organizationId` in curly brackets.</li>  <li>The actual resource path additional path parameter names in curly brackets.</li>  </ul>   Returns null if [isSCAPI()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#isscapi) returns false i.e. |
| [clientId](#clientid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the client id of the current SCAPI or OCAPI request. |
| [custom](#custom): [CustomAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.CustomAttributes.md) `(read-only)` | Returns all of the custom attributes associated with the request. |
| [geolocation](#geolocation): [Geolocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md) | Returns the physical location for the current request, if available. |
| [httpCookies](#httpcookies): [Cookies](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.Cookies.md) `(read-only)` | Returns the Cookies object, which can be used to read cookies sent by the client. |
| [httpHeaders](#httpheaders): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)` | Returns a Map containing all HTTP header values. |
| [httpHost](#httphost): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the host name or null if there is no host name. |
| [httpLocale](#httplocale): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the locale or null if there is no associated locale. |
| [httpMethod](#httpmethod): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the name of the HTTP method with which this request was made, for example, GET, POST, or PUT. |
| [httpParameterMap](#httpparametermap): [HttpParameterMap](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameterMap.md) `(read-only)` | Returns the parameter map that contains the HTTP parameters for the current request. |
| [httpParameters](#httpparameters): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)` | Returns a Map containing the raw HTTP parameters sent to the server. |
| [httpPath](#httppath): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the path. |
| [httpProtocol](#httpprotocol): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the HTTP protocol used for this request. |
| [httpQueryString](#httpquerystring): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the query string or null if there is no query string. |
| [httpReferer](#httpreferer): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the referer or null if there is no referer. |
| [httpRemoteAddress](#httpremoteaddress): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the remote address or null if no remote address is found. |
| ~~[httpRequest](#httprequest): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)~~ `(read-only)` | Identifies if this request is an HTTP request. |
| [httpSecure](#httpsecure): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns whether the HTTP communication is secure, which basically means that the communication happens via https. |
| [httpURL](#httpurl): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md) `(read-only)` | Returns the complete URL of the request which was received at the server. |
| [httpUserAgent](#httpuseragent): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the HTTP user agent or null if there is no user agent. |
| [includeRequest](#includerequest): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if the request represents a request for a remote include, false if it is a top-level request. |
| [locale](#locale): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the locale of the current request. |
| [ocapiVersion](#ocapiversion): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the OCAPI version of the current request. |
| [pageMetaData](#pagemetadata): [PageMetaData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PageMetaData.md) `(read-only)` | Returns the page meta data that are associated with the current request. |
| [requestID](#requestid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the unique identifier of the current request. |
| [session](#session): [Session](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md) `(read-only)` | Returns the session associated with this request. |
| [triggeredForm](#triggeredform): [Form](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.Form.md) `(read-only)` | Returns the form that was submitted by the client if the request represents a form submission. |
| [triggeredFormAction](#triggeredformaction): [FormAction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md) `(read-only)` | Returns the form action that was triggered by the client if the request represents a form submission. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| ~~[addHttpCookie](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#addhttpcookiecookie)([Cookie](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.Cookie.md))~~ | Adds the specified cookie to the outgoing response. |
| [getClientId](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#getclientid)() | Returns the client id of the current SCAPI or OCAPI request. |
| [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#getcustom)() | Returns all of the custom attributes associated with the request. |
| [getGeolocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#getgeolocation)() | Returns the physical location for the current request, if available. |
| [getHttpCookies](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gethttpcookies)() | Returns the Cookies object, which can be used to read cookies sent by the client. |
| [getHttpHeaders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gethttpheaders)() | Returns a Map containing all HTTP header values. |
| [getHttpHost](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gethttphost)() | Returns the host name or null if there is no host name. |
| [getHttpLocale](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gethttplocale)() | Returns the locale or null if there is no associated locale. |
| [getHttpMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gethttpmethod)() | Returns the name of the HTTP method with which this request was made, for example, GET, POST, or PUT. |
| [getHttpParameterMap](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gethttpparametermap)() | Returns the parameter map that contains the HTTP parameters for the current request. |
| [getHttpParameters](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gethttpparameters)() | Returns a Map containing the raw HTTP parameters sent to the server. |
| [getHttpPath](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gethttppath)() | Returns the path. |
| [getHttpProtocol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gethttpprotocol)() | Returns the HTTP protocol used for this request. |
| [getHttpQueryString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gethttpquerystring)() | Returns the query string or null if there is no query string. |
| [getHttpReferer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gethttpreferer)() | Returns the referer or null if there is no referer. |
| [getHttpRemoteAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gethttpremoteaddress)() | Returns the remote address or null if no remote address is found. |
| [getHttpURL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gethttpurl)() | Returns the complete URL of the request which was received at the server. |
| [getHttpUserAgent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gethttpuseragent)() | Returns the HTTP user agent or null if there is no user agent. |
| [getLocale](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#getlocale)() | Returns the locale of the current request. |
| [getOcapiVersion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#getocapiversion)() | Returns the OCAPI version of the current request. |
| [getPageMetaData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#getpagemetadata)() | Returns the page meta data that are associated with the current request. |
| [getRequestID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#getrequestid)() | Returns the unique identifier of the current request. |
| [getSCAPIPathParameters](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#getscapipathparameters)() | Returns a map containing all path parameters of current SCAPI request in the following way:  <ul>  <li>keys: path parameter names from path pattern</li>  <li>values: corresponding path parameter values from current request</li>  </ul>   Returns null if [isSCAPI()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#isscapi) returns false i.e. |
| [getSCAPIPathPattern](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#getscapipathpattern)() | Returns the SCAPI path pattern in the following way:   <ul>  <li>The first three segments `/api-family/api-name/version` with concrete values.</li>  <li>The /organizations part with the path parameter name `organizationId` in curly brackets.</li>  <li>The actual resource path additional path parameter names in curly brackets.</li>  </ul>   Returns null if [isSCAPI()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#isscapi) returns false i.e. |
| [getSession](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#getsession)() | Returns the session associated with this request. |
| [getTriggeredForm](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gettriggeredform)() | Returns the form that was submitted by the client if the request represents a form submission. |
| [getTriggeredFormAction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gettriggeredformaction)() | Returns the form action that was triggered by the client if the request represents a form submission. |
| ~~[isHttpRequest](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#ishttprequest)()~~ | Identifies if this request is an HTTP request. |
| [isHttpSecure](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#ishttpsecure)() | Returns whether the HTTP communication is secure, which basically means that the communication happens via https. |
| [isIncludeRequest](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#isincluderequest)() | Returns true if the request represents a request for a remote include, false if it is a top-level request. |
| [isSCAPI](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#isscapi)() | Returns whether the request originated in SCAPI. |
| [setGeolocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#setgeolocationgeolocation)([Geolocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md)) | Sets the physical location for the current request and remembers the new  value for the duration of the user session. |
| [setLocale](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#setlocalestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the given locale for the request. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### SCAPI
- SCAPI: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns whether the request originated in SCAPI.


---

### SCAPIPathParameters
- SCAPIPathParameters: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)`
  - : Returns a map containing all path parameters of current SCAPI request in the following way:
      
      - keys: path parameter names from path pattern
      - values: corresponding path parameter values from current request
      
      
      Returns null if [isSCAPI()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#isscapi) returns false i.e. if the request is not a SCAPI request.
      
      
      
      For example:
      
      - Current request: `/product/shopper-products/v1/organizations/sfcc_org/products/apple-ipod-shuffle`
      - Path pattern: `/product/shopper-products/v1/organizations/{organizationId}/products/{id}`
      - Result: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)with 2 key:value pairs: `organizationId:sfcc_org`and `id:apple-ipod-shuffle`.



---

### SCAPIPathPattern
- SCAPIPathPattern: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the SCAPI path pattern in the following way:
      
      
      - The first three segments `/api-family/api-name/version`with concrete values.
      - The /organizations part with the path parameter name `organizationId`in curly brackets.
      - The actual resource path additional path parameter names in curly brackets.
      
      
      Returns null if [isSCAPI()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#isscapi) returns false i.e. if the request is not a SCAPI request.
      
      
      
      For example, in the context of a request to get a single product from shopper-products API, this method would
      return `/product/shopper-products/v1/organizations/{organizationId}/products/{id}`



---

### clientId
- clientId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the client id of the current SCAPI or OCAPI request. If the request is not a SCAPI request or not an
      OCAPI request 'null' is returned. For client ids owned by Commerce Cloud Digital an alias is returned.



---

### custom
- custom: [CustomAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.CustomAttributes.md) `(read-only)`
  - : Returns all of the custom attributes associated with the request. The attributes are stored for the life time of
      the request.



---

### geolocation
- geolocation: [Geolocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md)
  - : Returns the physical location for the current request, if available. The
      location is calculated based on the IP address of the request. Note, if
      the geolocation tracking feature is not enabled, this method always
      returns null.



---

### httpCookies
- httpCookies: [Cookies](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.Cookies.md) `(read-only)`
  - : Returns the Cookies object, which can be used to read cookies sent by the client. Use the method
      `Response.addHttpCookie()` to add a cookie to the outgoing response.



---

### httpHeaders
- httpHeaders: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)`
  - : Returns a Map containing all HTTP header values.


---

### httpHost
- httpHost: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the host name or null if there is no host name.


---

### httpLocale
- httpLocale: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the locale or null if there is no associated locale.


---

### httpMethod
- httpMethod: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the name of the HTTP method with which this request was made, for example, GET, POST, or PUT.


---

### httpParameterMap
- httpParameterMap: [HttpParameterMap](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameterMap.md) `(read-only)`
  - : Returns the parameter map that contains the HTTP parameters for the current request.


---

### httpParameters
- httpParameters: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)`
  - : Returns a Map containing the raw HTTP parameters sent to the server. The Map contains name/value pairs. Each name
      is a String and each value is a String array.



---

### httpPath
- httpPath: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the path.


---

### httpProtocol
- httpProtocol: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the HTTP protocol used for this request. Possible values are "http" or "https". If the current activity
      is not related to an HTTP request, for example, when the request is part of a job, this method returns null.



---

### httpQueryString
- httpQueryString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the query string or null if there is no query string.


---

### httpReferer
- httpReferer: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the referer or null if there is no referer.


---

### httpRemoteAddress
- httpRemoteAddress: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the remote address or null if no remote address is found.


---

### httpRequest
- ~~httpRequest: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)~~ `(read-only)`
  - : Identifies if this request is an HTTP request. The method returns true, if the current processing is related to a
      HTTP request.


    **Deprecated:**
**warning:** Effectively always returns true.

---

### httpSecure
- httpSecure: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns whether the HTTP communication is secure, which basically means that the communication happens via https.
      If the current activity is not related to an HTTP request the method returns false.



---

### httpURL
- httpURL: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md) `(read-only)`
  - : Returns the complete URL of the request which was received at the server.
      This URL does not include SEO optimizations.



---

### httpUserAgent
- httpUserAgent: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the HTTP user agent or null if there is no user agent.


---

### includeRequest
- includeRequest: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if the request represents a request for a remote include, false if it is a top-level request.


---

### locale
- locale: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the locale of the current request. This locale is set by the system based on the information in the URL.
      It may be different from the locale returned by [getHttpLocale()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gethttplocale), which is the preferred locale sent by the user agent.



---

### ocapiVersion
- ocapiVersion: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the OCAPI version of the current request. If this is not
      an OCAPI request, 'null' is returned.



---

### pageMetaData
- pageMetaData: [PageMetaData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PageMetaData.md) `(read-only)`
  - : Returns the page meta data that are associated with the current request.


---

### requestID
- requestID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the unique identifier of the current request. The unique id is helpful for debugging purpose, e.g. relate
      debug messages to a particular request.



---

### session
- session: [Session](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md) `(read-only)`
  - : Returns the session associated with this request.


---

### triggeredForm
- triggeredForm: [Form](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.Form.md) `(read-only)`
  - : Returns the form that was submitted by the client if the request represents a form submission.


---

### triggeredFormAction
- triggeredFormAction: [FormAction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md) `(read-only)`
  - : Returns the form action that was triggered by the client if the request represents a form submission.


---

## Method Details

### addHttpCookie(Cookie)
- ~~addHttpCookie(cookie: [Cookie](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.Cookie.md)): void~~
  - : Adds the specified cookie to the outgoing response. This method can be called multiple times to set more than one
      cookie. If a cookie with the same cookie name, domain and path is set multiple times for the same response, only
      the last set cookie with this name is send to the client. This method can be used to set, update or delete
      cookies at the client. If the cookie doesn't exist at the client, it is set initially. If a cookie with the same
      name, domain and path already exists at the client, it is updated. A cookie can be deleted at the client by
      submitting a cookie with the maxAge attribute set to 0 (see `Cookie.setMaxAge()
       ` for more information).
      
      
      ```
      _Example, how a cookie can be deleted at the client:_
      
      var cookie : Cookie = new Cookie("SomeName", "Simple Value");
      
      cookie.setMaxAge(0);
      
      request.addHttpCookie(cookie);
      ```


    **Parameters:**
    - cookie - a Cookie object

    **Deprecated:**
**warning:** Use [Response.addHttpCookie(Cookie)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Response.md#addhttpcookiecookie) instead.
    **API Version:**
**note:** This method is deprecated and will be removed in the next API version.

---

### getClientId()
- getClientId(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the client id of the current SCAPI or OCAPI request. If the request is not a SCAPI request or not an
      OCAPI request 'null' is returned. For client ids owned by Commerce Cloud Digital an alias is returned.


    **Returns:**
    - a client id or alias in case of an OCAPI request, otherwise null.


---

### getCustom()
- getCustom(): [CustomAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.CustomAttributes.md)
  - : Returns all of the custom attributes associated with the request. The attributes are stored for the life time of
      the request.


    **Returns:**
    - all of the custom attributes associated with the request.


---

### getGeolocation()
- getGeolocation(): [Geolocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md)
  - : Returns the physical location for the current request, if available. The
      location is calculated based on the IP address of the request. Note, if
      the geolocation tracking feature is not enabled, this method always
      returns null.


    **Returns:**
    - The geolocation of the current request, or null if this is not
              available.



---

### getHttpCookies()
- getHttpCookies(): [Cookies](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.Cookies.md)
  - : Returns the Cookies object, which can be used to read cookies sent by the client. Use the method
      `Response.addHttpCookie()` to add a cookie to the outgoing response.


    **Returns:**
    - Cookies object or null if this is not an HTTP request


---

### getHttpHeaders()
- getHttpHeaders(): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Returns a Map containing all HTTP header values.

    **Returns:**
    - a Map containing all HTTP header values.


---

### getHttpHost()
- getHttpHost(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the host name or null if there is no host name.

    **Returns:**
    - the host name or null if there is no host name.


---

### getHttpLocale()
- getHttpLocale(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the locale or null if there is no associated locale.

    **Returns:**
    - the locale or null.


---

### getHttpMethod()
- getHttpMethod(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the HTTP method with which this request was made, for example, GET, POST, or PUT.

    **Returns:**
    - the HTTP method


---

### getHttpParameterMap()
- getHttpParameterMap(): [HttpParameterMap](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameterMap.md)
  - : Returns the parameter map that contains the HTTP parameters for the current request.

    **Returns:**
    - the HTTP parameter map


---

### getHttpParameters()
- getHttpParameters(): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Returns a Map containing the raw HTTP parameters sent to the server. The Map contains name/value pairs. Each name
      is a String and each value is a String array.


    **Returns:**
    - a Map containing all the raw HTTP parameters send to the server.


---

### getHttpPath()
- getHttpPath(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the path.

    **Returns:**
    - the path or null.


---

### getHttpProtocol()
- getHttpProtocol(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the HTTP protocol used for this request. Possible values are "http" or "https". If the current activity
      is not related to an HTTP request, for example, when the request is part of a job, this method returns null.


    **Returns:**
    - "http", "https" or null


---

### getHttpQueryString()
- getHttpQueryString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the query string or null if there is no query string.

    **Returns:**
    - the query string or null.


---

### getHttpReferer()
- getHttpReferer(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the referer or null if there is no referer.

    **Returns:**
    - the referer or null if there is no referer.


---

### getHttpRemoteAddress()
- getHttpRemoteAddress(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the remote address or null if no remote address is found.

    **Returns:**
    - the remote address or null if no remote address is found.


---

### getHttpURL()
- getHttpURL(): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns the complete URL of the request which was received at the server.
      This URL does not include SEO optimizations.


    **Returns:**
    - the URL as URL object


---

### getHttpUserAgent()
- getHttpUserAgent(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the HTTP user agent or null if there is no user agent.

    **Returns:**
    - the HTTP user agent or null if there is no user agent.


---

### getLocale()
- getLocale(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the locale of the current request. This locale is set by the system based on the information in the URL.
      It may be different from the locale returned by [getHttpLocale()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#gethttplocale), which is the preferred locale sent by the user agent.


    **Returns:**
    - the locale of the current request, like 'en\_US'


---

### getOcapiVersion()
- getOcapiVersion(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the OCAPI version of the current request. If this is not
      an OCAPI request, 'null' is returned.


    **Returns:**
    - OCAPI version of the current request


---

### getPageMetaData()
- getPageMetaData(): [PageMetaData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PageMetaData.md)
  - : Returns the page meta data that are associated with the current request.

    **Returns:**
    - the page meta data object


---

### getRequestID()
- getRequestID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the unique identifier of the current request. The unique id is helpful for debugging purpose, e.g. relate
      debug messages to a particular request.


    **Returns:**
    - the unique identifier of the current request.


---

### getSCAPIPathParameters()
- getSCAPIPathParameters(): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Returns a map containing all path parameters of current SCAPI request in the following way:
      
      - keys: path parameter names from path pattern
      - values: corresponding path parameter values from current request
      
      
      Returns null if [isSCAPI()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#isscapi) returns false i.e. if the request is not a SCAPI request.
      
      
      
      For example:
      
      - Current request: `/product/shopper-products/v1/organizations/sfcc_org/products/apple-ipod-shuffle`
      - Path pattern: `/product/shopper-products/v1/organizations/{organizationId}/products/{id}`
      - Result: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)with 2 key:value pairs: `organizationId:sfcc_org`and `id:apple-ipod-shuffle`.


    **Returns:**
    - the path parameter map or null


---

### getSCAPIPathPattern()
- getSCAPIPathPattern(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the SCAPI path pattern in the following way:
      
      
      - The first three segments `/api-family/api-name/version`with concrete values.
      - The /organizations part with the path parameter name `organizationId`in curly brackets.
      - The actual resource path additional path parameter names in curly brackets.
      
      
      Returns null if [isSCAPI()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#isscapi) returns false i.e. if the request is not a SCAPI request.
      
      
      
      For example, in the context of a request to get a single product from shopper-products API, this method would
      return `/product/shopper-products/v1/organizations/{organizationId}/products/{id}`


    **Returns:**
    - the path pattern or null.


---

### getSession()
- getSession(): [Session](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md)
  - : Returns the session associated with this request.

    **Returns:**
    - the session associated with this request.


---

### getTriggeredForm()
- getTriggeredForm(): [Form](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.Form.md)
  - : Returns the form that was submitted by the client if the request represents a form submission.

    **Returns:**
    - the form which was triggered


---

### getTriggeredFormAction()
- getTriggeredFormAction(): [FormAction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.FormAction.md)
  - : Returns the form action that was triggered by the client if the request represents a form submission.

    **Returns:**
    - the action of the form that was triggered


---

### isHttpRequest()
- ~~isHttpRequest(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)~~
  - : Identifies if this request is an HTTP request. The method returns true, if the current processing is related to a
      HTTP request.


    **Returns:**
    - true if the current processing is related to a HTTP request, false otherwise.

    **Deprecated:**
**warning:** Effectively always returns true.

---

### isHttpSecure()
- isHttpSecure(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns whether the HTTP communication is secure, which basically means that the communication happens via https.
      If the current activity is not related to an HTTP request the method returns false.



---

### isIncludeRequest()
- isIncludeRequest(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if the request represents a request for a remote include, false if it is a top-level request.


---

### isSCAPI()
- isSCAPI(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns whether the request originated in SCAPI.

    **Returns:**
    - true or false.


---

### setGeolocation(Geolocation)
- setGeolocation(geoLocation: [Geolocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md)): void
  - : Sets the physical location for the current request and remembers the new
      value for the duration of the user session. So any subsequent calls to
      [getGeolocation()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Request.md#getgeolocation) will return this value


    **Parameters:**
    - geoLocation - the geolocation object to use


---

### setLocale(String)
- setLocale(localeID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Sets the given locale for the request. The locale is only set if it is valid, if it is active and if it is
      allowed for the current site.


    **Parameters:**
    - localeID - the locale ID to be set, like 'en\_US'

    **Returns:**
    - true, if the locale was successfully set, false otherwise


---


