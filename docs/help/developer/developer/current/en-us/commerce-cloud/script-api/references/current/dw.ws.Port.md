---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f5b6c9fbf29fc045b88ac6824db44b980ee4192dc4f13d1c8896504caf65aa1
title: Class Port
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.ws.Port.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.ws.Port.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fa245406978b70a160aac466141164ba999858639aa92dbbf75a044d7d8cb1e
products:
  - B2C Commerce
---

# Class Port

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.ws.Port](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.ws.Port.md)

This class represents a port to a Service Endpoint Interface. This
class provides access to operations the service provides. Use the
WSUtil class to perform operations on the port such as setting
timeout values and configuring security.


Developers should set a low timeout to ensure responsiveness
of the site and avoid thread exhaustion (see [WSUtil.setRequestTimeout(Number, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.ws.WSUtil.md#setrequesttimeoutnumber-object)).
The default request timeout is 15 minutes when the web reference is used in a job,
and 2 minutes otherwise. If the timeout of the calling script is lower,
the script timeout is used.


**See Also:**
- [WSUtil](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.ws.WSUtil.md)


## Constant Summary

| Constant | Description |
| --- | --- |
| [ENCODING](#encoding): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Property constant for controlling the content type encoding of an outgoing message. |
| [ENDPOINT_ADDRESS_PROPERTY](#endpoint_address_property): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | The target service endpoint address. |
| [PASSWORD_PROPERTY](#password_property): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Password for authentication. |
| [SESSION_MAINTAIN_PROPERTY](#session_maintain_property): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | This boolean property is used by a service client to indicate whether or not it wants to  participate in a session with a service endpoint. |
| [USERNAME_PROPERTY](#username_property): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | User name for authentication. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [Port](#port)() |  |

## Method Summary

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### ENCODING

- ENCODING: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Property constant for controlling the content type encoding of an outgoing message.

    **See Also:**
    - [WSUtil.setProperty(String, Object, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.ws.WSUtil.md#setpropertystring-object-object)


---

### ENDPOINT_ADDRESS_PROPERTY

- ENDPOINT_ADDRESS_PROPERTY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : The target service endpoint address. When using this property, the URI
      scheme for the endpoint address specification must correspond to the
      protocol/transport binding for the binding in use.


    **See Also:**
    - [WSUtil.setProperty(String, Object, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.ws.WSUtil.md#setpropertystring-object-object)


---

### PASSWORD_PROPERTY

- PASSWORD_PROPERTY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Password for authentication. This property is used with the USERNAME\_PROPERTY.
      You can also use the  [WSUtil.setUserNamePassword(String, String, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.ws.WSUtil.md#setusernamepasswordstring-string-object) method instead of using these
      properties.


    **See Also:**
    - [WSUtil.setUserNamePassword(String, String, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.ws.WSUtil.md#setusernamepasswordstring-string-object)
    - [WSUtil.setProperty(String, Object, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.ws.WSUtil.md#setpropertystring-object-object)


---

### SESSION_MAINTAIN_PROPERTY

- SESSION_MAINTAIN_PROPERTY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : This boolean property is used by a service client to indicate whether or not it wants to
      participate in a session with a service endpoint. If this property is set to true, the service client indicates
      that it wants the session to be maintained. If set to false, the session is not maintained. The default value
      for this property is false.


    **See Also:**
    - [WSUtil.setProperty(String, Object, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.ws.WSUtil.md#setpropertystring-object-object)


---

### USERNAME_PROPERTY

- USERNAME_PROPERTY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : User name for authentication. This property is used with the PASSWORD\_PROPERTY.
      You can also use the [WSUtil.setUserNamePassword(String, String, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.ws.WSUtil.md#setusernamepasswordstring-string-object) method instead of using these
      properties.


    **See Also:**
    - [WSUtil.setUserNamePassword(String, String, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.ws.WSUtil.md#setusernamepasswordstring-string-object)
    - [WSUtil.setProperty(String, Object, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.ws.WSUtil.md#setpropertystring-object-object)


---

## Constructor Details

### Port()
- Port()
  - : 


---


