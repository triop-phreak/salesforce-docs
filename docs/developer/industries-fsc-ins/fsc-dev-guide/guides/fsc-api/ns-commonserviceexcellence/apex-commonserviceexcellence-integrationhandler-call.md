---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5149796f46f8dd536539814b308791618b653d97befd902552f2234fc24b62f5
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-commonserviceexcellence/apex-commonserviceexcellence-integrationhandler-call.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-commonserviceexcellence-integrationhandler-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec37166bcf34c2a43f908f1f3354c3058d671606217547f614e3d354a36676fe
products:
  - Financial Services
---

# `call(action, args)`

This method calls one of the available IntegrationHandler actions and passes arguments to that action.

## Signature

`public Object call(String action, Map<String, Object> args)`

## Parameters

- _action_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The action to call. The value must be one of the following method names:

      -   _executeOmniCallback_ — Invokes the [executeOmniCallback](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-commonserviceexcellence-integrationhandler-executeomnicallback.md) method.
      -   _getContinuation_ — Invokes the [getOmniContinuation](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-commonserviceexcellence-integrationhandler-getomnicontinuation.md) method.
      -   _getTransactionProperties_ — Checks if the org has the **Fetch Real Time Financial Account Info** preference set to on. If the preference is on, FlexCards display data from the core banking system.

- _args_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      The first three keys must be input, output, and options. The required keys under input depend on the method the action invokes. For the getTransactionProperties action, provide empty input, output, and options keys.

## Return Value

Type: Map\<String, Object>

The return values of the corresponding action.

The getTransactionProperties action returns the orgHasFetchFAInfo property, which is true or false based on whether the **Fetch Real Time Financial Account Info** preference is on or off.

## Usage

To use this class in an Integration Procedure, specify the class in the Remote Class property, the action in the Remote Method property, and the arguments in the Additional Input property.

