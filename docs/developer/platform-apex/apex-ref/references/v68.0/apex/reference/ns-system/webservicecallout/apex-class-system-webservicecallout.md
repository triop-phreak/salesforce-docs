---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba27d8ae4c2aa8079921ddcebe59e7f5a6b2f3ea573d0f0cd1874ad5e21d720d
title: WebServiceCallout Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/webservicecallout/apex-class-system-webservicecallout.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-webservicecallout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd052e900babdb9f3622b2e7ad13b4f321d86bbc0521a4eb5510757c104ed7b6
products:
  - Salesforce Platform
---

# WebServiceCallout Class

Enables making callouts to SOAP operations on an external Web service. This class is used in the Apex stub class that is auto-generated from a WSDL.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

- **[WebServiceCallout Methods](#webservicecallout-methods)**

**See Also**

- [_Apex Developer Guide_: SOAP Services: Defining a Class from a WSDL Document](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-wsdl2apex.html)

## WebServiceCallout Methods

The following is the static method for `WebServiceCallout`.

- **[invoke(stub, request, response, infoArray)](#invokestub-request-response-infoarray)**

  Invokes an external SOAP web service operation based on an Apex class that is auto-generated from a WSDL.

### invoke(stub, request, response, infoArray)

Invokes an external SOAP web service operation based on an Apex class that is auto-generated from a WSDL.

#### Signature

`public static void invoke(Object stub, Object request, Map<String,Object> response, List<String> infoArray)`


#### Parameters

- **_stub_**:

  Type:

  Object An instance of the Apex class that is auto-generated from a WSDL (the stub class).

- **_request_**:

  Type:

  Object The request to the external service. The request is an instance of a type that is created as part of the auto-generated stub class.

- **_response_**:

  Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class), Object\>

  A map of key-value pairs that represent the response that the external service sends after receiving the request. In each pair, the key is a response identifier. The value is the response object, which is an instance of a type that is created as part of the auto-generated stub class.

- **_infoArray_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)[]

  An array of strings that contains information about the callout—web service endpoint, SOAP action, request, and response. The order of the elements in the array matters.

  - Element at index 0 (`[0]`): One of the following options for identifying the URL of the external web service.

    - Endpoint URL. For example: `'http://YourServer/YourService'`
    - Named credential URL, which contains the scheme `callout`, the name of the named credential, and optionally, an appended path. For example: `'callout:MyNamedCredential/some/path'`

  - Element at index 1 (`[1]`): The SOAP action. For example: `'urn:dotnet.callouttest.soap.sforce.com/EchoString'`
  - Element at index 2 (`[2]`): The request namespace. For example: `'http://doc.sample.com/docSample'`
  - Element at index 3 (`[3]`): The request name. For example: `'EchoString'`
  - Element at index 4 (`[4]`): The response namespace. For example: `'http://doc.sample.com/docSample'`
  - Element at index 5 (`[5]`): The response name. For example: `'EchoStringResponse'`
  - Element at index 6 (`[6]`): The response type. For example: `'docSample.EchoStringResponse_element'`

#### Return Value

Type: Void

**See Also**

- [_Apex Developer Guide_: Named Credentials as Callout Endpoints](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-named-credentials.html)
