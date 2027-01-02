---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fcc736a1249af4c64c8c57dacdc97571e7c0a8feb7e09db41993bd76ee161ac
title: getOmniContinuation(requestId, params, options, devName, input)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-commonserviceexcellence/apex-commonserviceexcellence-integrationhandler-getomnicontinuation.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-commonserviceexcellence-integrationhandler-getomnicontinuation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43d92936a13e571a154cedb22d9c83623ac0021cd5494fe13c05ad53084e9abd
products:
  - Financial Services
---

# `getOmniContinuation(requestId, params, options, devName, input)`

Gets the Continuation object returned by the provider defined in the Integration Definition record referenced by the devName parameter.

## Signature

`global static Continuation getOmniContinuation(String requestId, Map<String, String> params, Map<String, Object> options, String devName, Map<String, Object> input)`

## Parameters

- _requestId_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Represents a unique ID string that identifies the request.

- _params_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), String>

      Represents parameters passed directly to the provider class.

- _options_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      Represents parameters passed by OmniStudio.

- _devName_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Represents the Developer Name of the Integration Definition record.

- _input_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      If the Integration Definition references an external service, the input parameter contains the following properties:

      -   InputRecordId — ID of the record containing the input data to the API call.
      -   OutputRecordId — ID of the record to which output data from the API call is written.

## Return Value

Returns the [Continuation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Continuation.htm) object.

## Usage

To use this class:

1.  Create a provider class that implements the ServiceIntegrationProvider interface, or create preprocessor and postprocessor OmniStrudio assets.
2.  Define an Integration Definition record in Setup.
3.  Call this method to get the Continuation to call from an Integration Procedure.

