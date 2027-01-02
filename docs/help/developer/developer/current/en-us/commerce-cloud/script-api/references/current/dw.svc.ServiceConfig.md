---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3853d449624ddbd40f629e2a194e004e6eef43d0c3b0c21b8a9f7e76cef79ca7
title: Class ServiceConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.svc.ServiceConfig.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceConfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 282227c99c6fc9a13400f6191db906963659db687e7f167dabbabf30355f3180
products:
  - B2C Commerce
---

# Class ServiceConfig

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.svc.ServiceConfig](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceConfig.md)

Configuration object for Services.


## Property Summary

| Property | Description |
| --- | --- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the unique Service ID. |
| [credential](#credential): [ServiceCredential](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCredential.md) `(read-only)` | Returns the related service credentials. |
| [profile](#profile): [ServiceProfile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceProfile.md) `(read-only)` | Returns the related service profile. |
| [serviceType](#servicetype): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the type of the service, such as HTTP or SOAP. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getCredential](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceConfig.md#getcredential)() | Returns the related service credentials. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceConfig.md#getid)() | Returns the unique Service ID. |
| [getProfile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceConfig.md#getprofile)() | Returns the related service profile. |
| [getServiceType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceConfig.md#getservicetype)() | Returns the type of the service, such as HTTP or SOAP. |

### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the unique Service ID.


---

### credential
- credential: [ServiceCredential](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCredential.md) `(read-only)`
  - : Returns the related service credentials.


---

### profile
- profile: [ServiceProfile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceProfile.md) `(read-only)`
  - : Returns the related service profile.


---

### serviceType
- serviceType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the type of the service, such as HTTP or SOAP.


---

## Method Details

### getCredential()
- getCredential(): [ServiceCredential](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCredential.md)
  - : Returns the related service credentials.

    **Returns:**
    - Related service credentials.


---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the unique Service ID.

    **Returns:**
    - unique Service ID.


---

### getProfile()
- getProfile(): [ServiceProfile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceProfile.md)
  - : Returns the related service profile.

    **Returns:**
    - Related service profile.


---

### getServiceType()
- getServiceType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the type of the service, such as HTTP or SOAP.

    **Returns:**
    - Type of the service, such as HTTP or SOAP.


---


