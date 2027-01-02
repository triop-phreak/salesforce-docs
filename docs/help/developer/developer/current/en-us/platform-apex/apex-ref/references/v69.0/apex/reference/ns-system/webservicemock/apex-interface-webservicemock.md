---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a52a66e1b53842467148b6aa29bc23d30818f342845535c9cb66ebd59b919d66
title: WebServiceMock Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/webservicemock/apex-interface-webservicemock.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-webservicemock.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7853385b1f1f7565b587ae2f8239d2e7f15e46cb92e30ffde5fadb5027c5c48f
products:
  - Salesforce Platform
---

# WebServiceMock Interface

Enables sending fake responses when testing Web service callouts of a class auto-generated from a WSDL.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

For an implementation example, see [Test Web Service Callouts](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-wsdl2apex-testing.html).

## WebServiceMock Methods

The following are methods for `WebServiceMock`.

-   **[doInvoke(stub, soapRequest, responseMap, endpoint, soapAction, requestName, responseNamespace, responseName, responseType)](#doinvokestub-soaprequest-responsemap-endpoint-soapaction-requestname-responsenamespace-responsename-responsetype)**  


    The implementation of this method is called by the Apex runtime to send a fake response when a Web service callout is made after `Test.setMock` has been called.


### doInvoke(stub, soapRequest, responseMap, endpoint, soapAction, requestName, responseNamespace, responseName, responseType)

The implementation of this method is called by the Apex runtime to send a fake response when a Web service callout is made after `Test.setMock` has been called.

#### Signature

`public Void doInvoke(Object stub, Object soapRequest, Map<String,Object> responseMap, String endpoint, String soapAction, String requestName, String responseNamespace, String responseName, String responseType)`



#### Parameters

-   **_stub_**:

    Type:

    Object An instance of the auto-generated class.

-   **_soapRequest_**:

    Type:

    Object The SOAP Web service request being invoked.

-   **_responseMap_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class), Object\>

    A collection of key/value pairs representing the response to send for the request. When implementing this interface, set the _responseMap_ argument to a key/value pair representing the response desired.

-   **_endpoint_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The endpoint URL for the request.

-   **_soapAction_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The requested SOAP operation.

-   **_requestName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The requested SOAP operation name.

-   **_responseNamespace_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The response namespace.

-   **_responseName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The name of the response element as defined in the WSDL.

-   **_responseType_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The class for the response as defined in the auto-generated class.


#### Return Value

Type: Void

#### Usage

