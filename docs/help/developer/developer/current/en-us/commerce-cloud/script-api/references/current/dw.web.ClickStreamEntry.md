---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd36a6900e4ed8939b918e3d18fa5c9ee5d0d179676f960f98cba75e0b84675e
title: Class ClickStreamEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.web.ClickStreamEntry.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a276d1be37f53bde7d9b6b7c6956b6dd6d4426c0ec2ea744cee1fc3c0e5d9a16
products:
  - B2C Commerce
---

# Class ClickStreamEntry

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.web.ClickStreamEntry](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md)

Represent an entry in the click stream.


## Property Summary

| Property | Description |
| --- | --- |
| [host](#host): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the host. |
| [locale](#locale): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the locale sent from the user agent. |
| [path](#path): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the path. |
| [pipelineName](#pipelinename): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the name of the called pipeline. |
| [queryString](#querystring): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the query string. |
| [referer](#referer): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the referer. |
| [remoteAddress](#remoteaddress): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the remote address. |
| [timestamp](#timestamp): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the entry's timestamp. |
| [url](#url): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the full URL for this click. |
| [userAgent](#useragent): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the user agent. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getHost](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md#gethost)() | Returns the host. |
| [getLocale](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md#getlocale)() | Returns the locale sent from the user agent. |
| [getParameter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md#getparameterstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns a specific parameter value from the stored query  string. |
| [getPath](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md#getpath)() | Returns the path. |
| [getPipelineName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md#getpipelinename)() | Returns the name of the called pipeline. |
| [getQueryString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md#getquerystring)() | Returns the query string. |
| [getReferer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md#getreferer)() | Returns the referer. |
| [getRemoteAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md#getremoteaddress)() | Returns the remote address. |
| [getTimestamp](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md#gettimestamp)() | Returns the entry's timestamp. |
| [getUrl](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md#geturl)() | Returns the full URL for this click. |
| [getUserAgent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.ClickStreamEntry.md#getuseragent)() | Returns the user agent. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### host
- host: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the host.


---

### locale
- locale: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the locale sent from the user agent.


---

### path
- path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the path.


---

### pipelineName
- pipelineName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the name of the called pipeline. In most cases the
      name can be derived from the path, but not in all cases. If with
      URL rewritting a special landing page is defined for a DNS name, than
      the system internally might use a specific pipeline associated with
      this landing page.



---

### queryString
- queryString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the query string.


---

### referer
- referer: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the referer.


---

### remoteAddress
- remoteAddress: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the remote address.


---

### timestamp
- timestamp: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the entry's timestamp.


---

### url
- url: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the full URL for this click. The URL is returned as relative
      URL.



---

### userAgent
- userAgent: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the user agent.


---

## Method Details

### getHost()
- getHost(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the host.

    **Returns:**
    - the host.


---

### getLocale()
- getLocale(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the locale sent from the user agent.

    **Returns:**
    - the locale sent from the user agent.


---

### getParameter(String)
- getParameter(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a specific parameter value from the stored query
      string. The method can be used to extract a source code or
      affiliate id out of the URLs in the click stream.
      
      The method returns null if there is no parameter with the given name.


    **Parameters:**
    - name - the name of the parameter.

    **Returns:**
    - the value associated with the specified parameter,
      or null.



---

### getPath()
- getPath(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the path.

    **Returns:**
    - the path.


---

### getPipelineName()
- getPipelineName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the called pipeline. In most cases the
      name can be derived from the path, but not in all cases. If with
      URL rewritting a special landing page is defined for a DNS name, than
      the system internally might use a specific pipeline associated with
      this landing page.


    **Returns:**
    - the name of the called pipeline.


---

### getQueryString()
- getQueryString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the query string.

    **Returns:**
    - the query string.


---

### getReferer()
- getReferer(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the referer.

    **Returns:**
    - the referer.


---

### getRemoteAddress()
- getRemoteAddress(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the remote address.

    **Returns:**
    - the remote address.


---

### getTimestamp()
- getTimestamp(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the entry's timestamp.

    **Returns:**
    - the entry's timestamp.


---

### getUrl()
- getUrl(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the full URL for this click. The URL is returned as relative
      URL.


    **Returns:**
    - the full URL for this click.


---

### getUserAgent()
- getUserAgent(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the user agent.

    **Returns:**
    - the user agent.


---


