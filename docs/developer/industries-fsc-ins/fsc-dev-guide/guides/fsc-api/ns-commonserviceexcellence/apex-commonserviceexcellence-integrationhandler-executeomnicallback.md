---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35bcda282d29808a032cd3dfb2e2c6d16c1548d6db67db624cb2dd9645962b57
title: executeOmniCallback(input, output, options)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-commonserviceexcellence/apex-commonserviceexcellence-integrationhandler-executeomnicallback.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-commonserviceexcellence-integrationhandler-executeomnicallback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f7ec415ad9a50394a00368b21df5bf17a44e8d635a997e5721d1bc0b5cfc743
products:
  - Financial Services
---

# `executeOmniCallback(input, output, options)`

Calls back the method that is called automatically after the Continuation from getOmniContinuation is executed. Internally calls the callback method of the provider.

## Signature

`global static Object executeOmniCallback(Map<String, Object> input, Map<String, Object> output, Map<String, Object> options)`

## Parameters

- _input_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      Represents the original input that was passed into getOmniContinuation method.

- _output_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      Represents the output from the API call.

- _options_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      Represents parameters passed by OmniStudio.

## Return Value

Returns the IntegrationCalloutResponse object, which contains the following properties:

-   Boolean isSuccess — Indicates if the API call was successful.
-   Map\<String, Object\> returnValue — Response from the API call after the callback method has processed the response.
-   String error — Contains the error message in case of an error.

## Usage

This method isn't meant to be called directly — the [OmniContinuation](https://help.salesforce.com/s/articleView?id=xcloud.os_make_a_long_running_remote_call_using_omnistudio_omnicontinuation_56479.htm&type=5) framework calls it automatically.

