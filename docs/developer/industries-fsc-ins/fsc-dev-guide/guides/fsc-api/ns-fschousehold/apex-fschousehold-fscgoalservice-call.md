---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8956c13703c840eb2120e57ff225189cd18220bbbdec970eabb9b22932e75ebf
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fschousehold/apex-fschousehold-fscgoalservice-call.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fschousehold-fscgoalservice-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bab2e7fb78ee274b65ba3363d7def4b73c5ba83c75c172bd00ad4232d485cea1
products:
  - Financial Services
---

# `call(action, args)`

This method calls one of the available FSCGoalService actions and passes arguments to that action.

## API Version

59.0

## Signature

`public Object call(String action, Map<String, Object> args)`

## Parameters

- _action_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The action to call. The value must be one of the following action names:

      -   _FinancialGoalPriority_ — Returns the Priority picklist values of a Financial Goal.
      -   _FinancialGoalStatus_ — Returns the Status picklist values of a Financial Goal.
      -   _FinancialGoalFrequency_ (API version 60.0) — Returns the Frequency picklist values of a Financial Goal.
      -   _hasCreateAccessFinancialGoal_ (API version 60.0) — Returns `true` if the user has Create access to the FinancialGoal object in their User Profile Standard Object Permissions.
      -   _hasEditAccessFinancialGoal_ (API version 60.0) — Returns `true` if the user has Edit access to the FinancialGoal object in their User Profile Standard Object Permissions.
      -   _hasDeleteAccessFinancialGoal_ (API version 60.0) — Returns `true` if the user has Delete access to the FinancialGoal object in their User Profile Standard Object Permissions.

- _args_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      The first three keys must be input, output, and options. The required keys under input depend on the method the action invokes. None of the actions require input, so for all actions, provide empty input, output, and options keys.

## Return Value

Type: Map\<String, Object>

The return values of the corresponding action. See the parameter descriptions.

## Usage

To use this method in an Integration Procedure, specify the class in the Remote Class property, the action in the Remote Method property, and the arguments in the Additional Input property.

