---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66fd0d18aeddc5579cac91a8330178e255adc523bc681f9165b084a96f1b62ca
title: Class FTPServiceDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.svc.FTPServiceDefinition.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.FTPServiceDefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57392f6a8fb7b641f15466a204e81546a3c9204deec079484d40f6ead9d63fd6
products:
  - B2C Commerce
---

# Class FTPServiceDefinition

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.svc.ServiceDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceDefinition.md)
    - [dw.svc.FTPServiceDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.FTPServiceDefinition.md)

Represents an FTP or SFTP Service Definition.


There are two basic styles of configuration for this service.


In the first style, `createRequest` is implemented to call the setOperation method on the Service. This
will cause the single operation to be performed and returned as the data object in the `parseResponse`
method. Any error status is set automatically based on the returned value of the operation.


In the second style, `execute` is implemented to perform one or more operations using the serviceClient
available on the Service object. This serviceClient will be either an [FTPClient](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md) or an
[SFTPClient](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md). The return value of execute will be passed as the data object in the
`parseResponse` method.


**Deprecated:**
**warning:** This class is only used with the deprecated [ServiceRegistry](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceRegistry.md). Use the [LocalServiceRegistry](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.LocalServiceRegistry.md)
            instead, which allows configuration on the [FTPService](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.FTPService.md) directly.
**API Version:**
**note:** No longer available as of version 19.10.

## Property Summary

| Property | Description |
| --- | --- |
| [autoDisconnect](#autodisconnect): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) | Returns the status of whether the underlying FTP connection will be disconnected after the service call. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [isAutoDisconnect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.FTPServiceDefinition.md#isautodisconnect)() | Returns the status of whether the underlying FTP connection will be disconnected after the service call. |
| [setAutoDisconnect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.FTPServiceDefinition.md#setautodisconnectboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Sets the auto-disconnect flag. |

### Methods inherited from class ServiceDefinition

[configure](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceDefinition.md#configureobject), [getConfiguration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceDefinition.md#getconfiguration), [getServiceName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceDefinition.md#getservicename), [isMock](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceDefinition.md#ismock), [isThrowOnError](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceDefinition.md#isthrowonerror), [setMock](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceDefinition.md#setmock), [setThrowOnError](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceDefinition.md#setthrowonerror)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### autoDisconnect
- autoDisconnect: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns the status of whether the underlying FTP connection will be disconnected after the service call.


---

## Method Details

### isAutoDisconnect()
- isAutoDisconnect(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns the status of whether the underlying FTP connection will be disconnected after the service call.

    **Returns:**
    - The auto-disconnect flag.


---

### setAutoDisconnect(Boolean)
- setAutoDisconnect(b: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): [FTPServiceDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.FTPServiceDefinition.md)
  - : Sets the auto-disconnect flag.
      
      
      If true, the underlying FTP connection will be disconnected after the service call. If false then it will remain
      open. The default value is true.


    **Parameters:**
    - b - true to enable auto-disconnect, false otherwise.

    **Returns:**
    - this FTP or SFTP Service Definition.


---


