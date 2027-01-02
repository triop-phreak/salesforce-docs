---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5501a0b56f122a00b84d4dc73ec339cfbb0e4d9e5fc98b125406da93df0d1b1f
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fschousehold/apex-fschousehold-fscplanservice-call.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fschousehold-fscplanservice-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34ce63530619755988deb8a28ed4dd279186669423768988686ae99799231dd3
products:
  - Financial Services
---

# `call(action, args)`

This method calls one of the available FSCPlanService actions and passes arguments to that action.

## API Version

60.0

## Signature

`public Object call(String action, Map<String, Object> args)`

## Parameters

- _action_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The action to call. The value must be one of the following action names:

      -   _FinancialPlanStatus_ — Returns the Status picklist values of a Financial Plan.
      -   _FinancialPlanType_ — Returns the Type picklist values of a Financial Plan.
      -   _IsOnDemandRollupRefreshEnabled_ — Returns the boolean value which represent whether on demand data refresh is enabled or not.

- _args_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      The first three keys must be input, output, and options. The required keys under input depend on the method the action invokes. None of the actions require input, so for all actions, provide empty input, output, and options keys.

## Return Value

Type: Map\<String, Object>

The return values of the corresponding action. See the parameter descriptions.

## Usage

To use this method in an Integration Procedure, specify the class in the Remote Class property, the action in the Remote Method property, and the arguments in the Additional Input property.

