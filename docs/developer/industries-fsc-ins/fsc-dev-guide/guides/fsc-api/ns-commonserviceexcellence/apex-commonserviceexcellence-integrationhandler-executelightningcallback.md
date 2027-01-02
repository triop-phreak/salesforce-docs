---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cab6d237839c87442ccb64fcb53831b3756b161494c46316aa3664e45ea799a
title: executeLightningCallback(labels, state)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-commonserviceexcellence/apex-commonserviceexcellence-integrationhandler-executelightningcallback.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-commonserviceexcellence-integrationhandler-executelightningcallback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f57b6b3ba29265bdc0ef5b3804a913d6da0fdd823a472eb7a78bd898418014f
products:
  - Financial Services
---

# `executeLightningCallback(labels, state)`

Calls back the method that is called automatically after the Continuation from getLightningContinuation is executed. Internally calls the callback method of the provider.

## Signature

`global static Object executeLightningCallback(List<String> labels, Map<String, Object> state)`

## Parameters

- _labels_

    - : Type: List\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)>

      Represents a list of label strings for retrieving the callout responses.

- _state_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      Represents a map with the request ID, provider key, and Continuation state.

## Return Value

Returns one of the following:

-   If successful, returns a Map\<String, Object\> response from the API call after the callback method has processed the response.
-   If unsuccessful, returns a String value containing the error message.

## Usage

This method isn't meant to be called directly — the LWC framework calls it automatically.

