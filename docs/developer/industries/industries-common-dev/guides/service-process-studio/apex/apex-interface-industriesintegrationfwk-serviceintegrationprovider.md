---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bb8dc6821ead89bbd433acfa54758c58be96b9ce68c1774059afa7fee5fb31b
title: ServiceIntegrationProvider Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/apex/apex-interface-industriesintegrationfwk-serviceintegrationprovider.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-interface-industriesintegrationfwk-serviceintegrationprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8d5aefedd38ea86257bf71660b750235ca25a9270a49925cd70dd01cd667578
products:
  - Industry Solutions
---

# ServiceIntegrationProvider Interface

Implement the ServiceIntegrationProvider interface to use the integration framework with Continuation.

## Namespace

[industriesintegrationfwk](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-namespace-industriesintegrationfwk.md)

## Usage

The IntegrationHandler class calls a class that implements this interface. The ServiceExcellenceAlertCard and ServiceExcellenceGenericAlertCard have Integration Procedure data sources that call the IntegrationHandler class. These FlexCards display information about financial accounts.

- **[ServiceIntegrationProvider Methods](#serviceintegrationprovider-methods)**

## ServiceIntegrationProvider Methods

The following are methods for `ServiceIntegrationProvider`.

- **[getCalloutRequest(requestId, params, attributes)](#getcalloutrequestrequestid-params-attributes)**

  Fetches the Continuation object, which stores the API call request and its attributes.

- **[getCalloutResponse(httpResponseList, state, attributes)](#getcalloutresponsehttpresponselist-state-attributes)**

  Fetches the response data from the API call and performs postprocessing.

- **[getProviderAttributes()](#getproviderattributes)**

  Tells the integration framework what attributes are expected and provides defaults for values that might be missing in the Integration Definition.

### `getCalloutRequest(requestId, params, attributes)`

Fetches the Continuation object, which stores the API call request and its attributes.

#### Signature

`public IntegrationCalloutRequest getCalloutRequest(String requestId, Map<String, String> params, Map<String, Object> attributes)`

#### Parameters

- _requestId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Represents the Request GUID that uniquely identifies the API call.

- _params_

  - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string),String>

    Represents the input data containing the payload for the API call.

- _attributes_

  - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string),Object>

    Represents attribute data from the Integration Definition record.

#### Return Value

Type: IntegrationCalloutRequest object

#### Usage

Used by the IntegrationHandler class to retrieve the Continuation object.

### `getCalloutResponse(httpResponseList, state, attributes)`

Fetches the response data from the API call and performs postprocessing.

#### Signature

`public IntegrationCalloutResponse getCalloutResponse(List<HttpResponse> httpResponseList, Object state, Map<String, Object> attributes)`

#### Parameters

- _httpResponseList_

  - : Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[HttpResponse](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_restful_http_httpresponse.htm#apex_classes_restful_http_httpresponse)>

    Represents the response data from the API call.

- _state_

  - : Type: Object

    Represents the value of the State property of the Continuation object created by the getCalloutRequest method.

- _attributes_

  - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string),Object>

    Represents attribute data from the Integration Definition record.

#### Return Value

Type: IntegrationCalloutResponse object

#### Usage

Used by the IntegrationHandler class for postprocessing after the API call.

### `getProviderAttributes()`

Tells the integration framework what attributes are expected and provides defaults for values that might be missing in the Integration Definition.

#### Signature

`public List<ApexProviderAttr> getProviderAttributes()`

#### Parameters

None

#### Return Value

Type: List\<ApexProviderAttr>

#### Usage

Used by the IntegrationHandler class to retrieve default values from the Integration Definition record.
