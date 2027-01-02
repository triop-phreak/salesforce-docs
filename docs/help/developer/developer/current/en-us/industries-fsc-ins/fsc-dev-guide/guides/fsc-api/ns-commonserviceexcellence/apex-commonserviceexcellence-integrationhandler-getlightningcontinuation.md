---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c75e9141fee01a2b73da4113921f7cc71e943dcd10ad964da1afc630dcb89dd0
title: getLightningContinuation(requestId, params, devName, input)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-commonserviceexcellence/apex-commonserviceexcellence-integrationhandler-getlightningcontinuation.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-commonserviceexcellence-integrationhandler-getlightningcontinuation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ed1ddfe767a259736bcf810c021f98c8451be5680172ea6b43c75a89f5d6110
products:
  - Financial Services
---

# `getLightningContinuation(requestId, params, devName, input)`

Gets the Continuation object returned by the provider defined in the Integration Definition record referenced by the devName parameter.

## Signature

`global static Continuation getLightningContinuation(String requestId, Map<String, String> params, String devName, Map<String, Object> input)`

## Parameters

- _requestId_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Represents a unique ID string that identifies the request.

- _params_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), String>

      Represents parameters passed directly to the provider class.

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

1.  Create a provider class or preprocessor and postprocessor OmniStrudio assets.
2.  Define an Integration Definition record in Setup.
3.  Call this method to get the Continuation to call from the LWC component.

