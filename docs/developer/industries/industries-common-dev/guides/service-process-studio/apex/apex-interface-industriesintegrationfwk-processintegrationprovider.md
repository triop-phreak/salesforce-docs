---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9e25b6285499b18d00493567fcdd7b5858959a680676d505a169e412788f12f
title: ProcessIntegrationProvider Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/apex/apex-interface-industriesintegrationfwk-processintegrationprovider.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-interface-industriesintegrationfwk-processintegrationprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24820e18a06bfdc19f76e5268b79270a51e5cb3b15fd9fe7e336fd99a1bbe717
products:
  - Industry Solutions
---

# ProcessIntegrationProvider Interface

Implement the ProcessIntegrationProvider interface to create a class for use with the Industries: Send Apex Async Request invocable action.

## Namespace

[industriesintegrationfwk](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-namespace-industriesintegrationfwk.md)

## Usage

The Fee Reversal and Address Update service processes use classes that implement the ProcessIntegrationProvider interface to handle their attributes. This class fetches the svcCatalogRequestId after the Service Catalog Resource connect API has been invoked.

- **[ProcessIntegrationProvider Methods](#processintegrationprovider-methods)**

## ProcessIntegrationProvider Methods

The following are methods for `ProcessIntegrationProvider`.

- **[executeCallout(requestGuid, inputRecordId, payload, attributes)](#executecalloutrequestguid-inputrecordid-payload-attributes)**

  Invokes an API call with a SvcCatalogRequest ID and Integration Definition attributes.

- **[getProviderAttributes()](#getproviderattributes)**

  Tells the integration framework what attributes are expected and provides defaults for values that might be missing in the Integration Definition.

### `executeCallout(requestGuid, inputRecordId, payload, attributes)`

Invokes an API call with a SvcCatalogRequest ID and Integration Definition attributes.

#### Signature

`public IntegrationCalloutResponse executeCallout(String requestGuid, String inputRecordId, String payload, Map<String, Object> attributes)`

#### Parameters

- _requestGuid_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Represents the Request GUID that uniquely identifies the API call.

- _inputRecordId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Represents the input record that contains the payload for the API call.

- _payload_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Represents an additional payload provided outside of the inputRecordId.

- _attributes_

  - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string),Object>

    Represents attribute data from the Integration Definition record.

#### Return Value

Type: IntegrationCalloutResponse object

### `getProviderAttributes()`

Tells the integration framework what attributes are expected and provides defaults for values that might be missing in the Integration Definition.

#### Signature

`public List<ApexProviderAttr> getProviderAttributes()`

#### Parameters

None

#### Return Value

Type: List\<ApexProviderAttr>
