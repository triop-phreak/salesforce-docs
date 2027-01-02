---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 655d7f80b1424599642e67ae150f2ca1fdf02d9a49614bd496604044148c715f
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fschousehold/apex-fschousehold-fscfinancialaccountservice-call.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fschousehold-fscfinancialaccountservice-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d20f1e52babab0be204c8183141626a7969bfa566d32acb97f17385a827f625b
products:
  - Financial Services
---

# `call(action, args)`

This method calls one of the available FSCFinancialAccountService actions and passes arguments to that action.

## API Version

60.0

## Signature

`public Object call(String action, Map<String, Object> args)`

## Parameters

- _action_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The action to call. The value must be one of the following action names:

      -   _isFinancialAccountMgmtPrefEnabled_ — Returns `true` if the FinancialAccountMgmt permission is enabled in the org.

- _args_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      The first three keys must be input, output, and options. The required keys under input depend on the method the action invokes. None of the actions require input, so for all actions, provide empty input, output, and options keys.

## Return Value

Type: Map\<String, Object>

The return values of the corresponding action. See the parameter descriptions.

## Usage

To use this method in an Integration Procedure, specify the class in the Remote Class property, the action in the Remote Method property, and the arguments in the Additional Input property.

