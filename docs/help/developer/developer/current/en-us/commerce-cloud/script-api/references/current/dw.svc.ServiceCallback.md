---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cf7c49fba126e53c9c4fec61c4e308df10960ba77b40a27b9c6b6834f59cf2f
title: Class ServiceCallback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.svc.ServiceCallback.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 456dffb1786b9be3ef8154b660d533f7f25f3d1782e26e4312c44e53931e6b29
products:
  - B2C Commerce
---

# Class ServiceCallback

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.svc.ServiceCallback](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md)

Defines callbacks for use with the [LocalServiceRegistry](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.LocalServiceRegistry.md).


Note this class itself is not used directly, and is present only for documentation of the available callback methods.


These methods are called in sequence when a service is called:

1. [initServiceClient(Service)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#initserviceclientservice)-- Creates the underlying client that will be used to make the call. This is   intended for SOAP Services and optionally for setting configuration options on the HTTP client. Other client types   will be created automatically.      2. [createRequest(Service, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#createrequestservice-object)-- Given arguments to the [Service.call(Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md#callobject), configure      the actual service request. This may include setting request headers, defining the message body, etc.            3. [execute(Service, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#executeservice-object)-- Perform the actual request. At this point the client has been configured         with the relevant credentials, so the call should be made. This is required for SOAP services.                  4. [parseResponse(Service, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#parseresponseservice-object)-- Convert the result of the call into an object to be returned from the            [Service.call(Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md#callobject)method.            If the service is mocked (see [Service.isMock()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md#ismock)), then [mockFull(Service, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#mockfullservice-object)takes the place            of this entire sequence. If that is not implemented, then [mockCall(Service, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#mockcallservice-object)takes the place of just            the [execute(Service, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#executeservice-object)method.            
The URL, request, and response objects may be logged. To avoid logging sensitive data,            [filterLogMessage(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#filterlogmessagestring)and/or [getRequestLogMessage(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#getrequestlogmessageobject)and            [getResponseLogMessage(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#getresponselogmessageobject)must be implemented. If they are not implemented then this logging will not be            done on Production environments.            
There are some special considerations for the combination of service type and callback:             |     | Service Type | initServiceClient | createRequest | execute | parseResponse |
| --- |--- |--- |--- |--- |--- |
| HTTP | This is only required to use non-default options. It must return either a [HTTPClient](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.HTTPClient.md) or a Map  containing the [HTTPClient.HTTPClient(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.HTTPClient.md#httpclientobject) options. | Required unless execute is provided. The return value is expected to be either a String or array of  [HTTPRequestPart](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.HTTPRequestPart.md), which will be used as the request body | Not called unless a boolean "executeOverride:true" is set on the callback. This is a temporary limitation, a  future release will always call this callback if it is present | Required unless execute is provided. |
| HTTPForm | Not normally implemented. Must return a [HTTPClient](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.HTTPClient.md) | Not normally implemented. Default behavior constructs an "application/x-www-form-urlencoded" request based on a  Map given as an argument. | Not normally implemented. The same limitations as HTTP regarding the "executeOverride" flag apply here. | Optional. Default behavior is to return the response body as a String. |
| SOAP | Optional. This must return the Webservice stub or port | Required. If initServiceClient was not provided, then this function must call  [SOAPService.setServiceClient(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.SOAPService.md#setserviceclientobject) with the stub or port | Required. A typical implementation will call the webservice via a method on the service client | Optional. Default behavior returns the output of execute |
| FTP | Not normally implemented. Must return a [FTPClient](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md) or [SFTPClient](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md) | Required unless execute is defined. If present, it should call  [FTPService.setOperation(String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.FTPService.md#setoperationstring-object) | Optional. An implementation may call any required methods on the given client. The default implementation calls  the Operation that was set up and returns the result. | Optional. Default behavior returns the output of execute |
| GENERIC | Optional. | Optional. | Required. The GENERIC type allows any code to be wrapped in the service framework layer, and it's up to this  execute method to define what that logic is. | Optional. |



## Property Summary

| Property | Description |
| --- | --- |
| [URL](#url): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Allows overriding the URL provided by the service configuration. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [createRequest](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#createrequestservice-object)([Service](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Creates a request object to be used when calling the service. |
| [execute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#executeservice-object)([Service](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Provides service-specific execution logic. |
| [filterLogMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#filterlogmessagestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Allows filtering communication URL, request, and response log messages. |
| [getRequestLogMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#getrequestlogmessageobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Creates a communication log message for the given request. |
| [getResponseLogMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#getresponselogmessageobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Creates a response log message for the given request. |
| [getURL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#geturl)() | Allows overriding the URL provided by the service configuration. |
| [initServiceClient](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#initserviceclientservice)([Service](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md)) | Creates a protocol-specific client object. |
| [mockCall](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#mockcallservice-object)([Service](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Override this method to mock the remote portion of the service call. |
| [mockFull](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#mockfullservice-object)([Service](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Override this method to mock the entire service call, including the createRequest, execute, and parseResponse phases. |
| [parseResponse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#parseresponseservice-object)([Service](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Creates a response object from a successful service call. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### URL
- URL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Allows overriding the URL provided by the service configuration.
      
      
      It is usually better to call [Service.setURL(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md#seturlstring) within [createRequest(Service, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#createrequestservice-object)
      because that allows you to modify the existing URL based on call parameters.



---

## Method Details

### createRequest(Service, Object...)
- createRequest(service: [Service](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md), params: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Creates a request object to be used when calling the service.
      
      
      The type of the object expected is dependent on the service. For example, the [HTTPService](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.HTTPService.md) expects the
      HTTP request body to be returned.
      
      
      This is required unless the execute method is implemented.
      
      
      It is not recommended to have a service accept a single array or list as a parameter, since doing so requires
      some extra work when actually calling the service. See [Service.call(Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md#callobject) for more details.


    **Parameters:**
    - service - Service being executed.
    - params - Parameters given to the call method.

    **Returns:**
    - Request object to give to the execute method.


---

### execute(Service, Object)
- execute(service: [Service](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md), request: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Provides service-specific execution logic.
      
      
      This can be overridden to execute a chain of FTP commands in the [FTPService](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.FTPService.md), or perform the actual remote
      call on a webservice stub in the [SOAPService](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.SOAPService.md).


    **Parameters:**
    - service - Service being executed.
    - request - Request object returned by [createRequest(Service, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#createrequestservice-object).

    **Returns:**
    - Response from the underlying call, to be sent to [parseResponse(Service, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#parseresponseservice-object).

    **Throws:**
    - Exception - 


---

### filterLogMessage(String)
- filterLogMessage(msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Allows filtering communication URL, request, and response log messages.
      
      
      If not implemented, then no filtering will be performed and the message will be logged as-is.


    **Parameters:**
    - msg - Original log message.

    **Returns:**
    - Message to be logged.


---

### getRequestLogMessage(Object)
- getRequestLogMessage(request: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Creates a communication log message for the given request.
      
      
      If not implemented then the default logic will be used to convert the request into a log message.


    **Parameters:**
    - request - Request object.

    **Returns:**
    - Log message, or null to create and use the default message.


---

### getResponseLogMessage(Object)
- getResponseLogMessage(response: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Creates a response log message for the given request.
      
      
      If not implemented then the default logic will be used to convert the response into a log message.


    **Parameters:**
    - response - Response object.

    **Returns:**
    - Log message, or null to create and use the default message.


---

### getURL()
- getURL(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Allows overriding the URL provided by the service configuration.
      
      
      It is usually better to call [Service.setURL(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md#seturlstring) within [createRequest(Service, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#createrequestservice-object)
      because that allows you to modify the existing URL based on call parameters.


    **Returns:**
    - URL to use. The default behavior is to use the URL from the service configuration.


---

### initServiceClient(Service)
- initServiceClient(service: [Service](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Creates a protocol-specific client object.
      
      
      This does not normally need to be implemented, except in the case of SOAP services.
      
      
      It may also be used for HTTP services to override the default configuration.
      
      
      
      
      Example SOAP service:
      
      ```
      initServiceClient: function( svc ) {
          return webreferences2.MyWSDL.getDefaultService();
      }
      ```
      
      Example configuration override for an HTTP service:
      
      ```
      initServiceClient: function( svc ) {
          return { allowHTTP2: true };
      }
      ```


    **Parameters:**
    - service - the Service object.

    **Returns:**
    - Client object

    **Throws:**
    - Exception - 


---

### mockCall(Service, Object)
- mockCall(service: [Service](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md), requestObj: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Override this method to mock the remote portion of the service call.
      
      
      Other callbacks like createRequest and parseResponse are still called.


    **Parameters:**
    - service - Service being executed.
    - requestObj - Request object returned by [createRequest(Service, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#createrequestservice-object).

    **Returns:**
    - Mock response, to be sent to [parseResponse(Service, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.ServiceCallback.md#parseresponseservice-object).

    **Throws:**
    - Exception - 


---

### mockFull(Service, Object...)
- mockFull(service: [Service](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Override this method to mock the entire service call, including the createRequest, execute, and parseResponse phases.

    **Parameters:**
    - service - Service being executed.
    - args - Arguments from the Service call method.

    **Returns:**
    - Object to return in the service call's [Result](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md).

    **Throws:**
    - Exception - 


---

### parseResponse(Service, Object)
- parseResponse(service: [Service](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Service.md), response: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Creates a response object from a successful service call.
      
      
      This response object will be the output object of the call method's Result.


    **Parameters:**
    - service - Service being executed.
    - response - Service-specific response object. For example, the [HTTPService](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.HTTPService.md) service provides             the underlying [HTTPClient](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.HTTPClient.md) object that made the HTTP call.

    **Returns:**
    - Object to return in the service call's [Result](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.svc.Result.md).


---


