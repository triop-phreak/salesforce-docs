---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea17d4bbeb5bb868183ca2ce8ce6c032965f4fd81f44fa18e67c28e37f9246ba
title: executeCallout(requestId, payload, devName)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-commonserviceexcellence/apex-commonserviceexcellence-integrationhandler-executecallout.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-commonserviceexcellence-integrationhandler-executecallout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 511b4df1c2407679692ad63492c5df572e2281fc419deeeba096f6702b1f4c32
products:
  - Financial Services
---

# `executeCallout(requestId, payload, devName)`

Calls the provider class defiled in the Integration Definition record referenced by the devName parameter. The Industries: SendApex Async Request invocable action calls this method.

## Signature

`global static IntegrationCalloutResponse executeCallout(String requestId, String payload, String devName)`

## Parameters

- _requestId_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Represents a unique ID string that identifies the record containing the input data to the API call.

- _payload_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Represents any string that needs to be passed directly to the provider.

- _devName_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Represents the Developer Name of the Integration Definition record.

## Return Value

Returns the IntegrationCalloutResponse object, which contains the following properties:

-   Boolean isSuccess — Indicates if the API call was successful.
-   Map\<String, Object\> returnValue — Response from the API call after the callback method has processed the response.
-   String error — Contains the error message in case of an error.

