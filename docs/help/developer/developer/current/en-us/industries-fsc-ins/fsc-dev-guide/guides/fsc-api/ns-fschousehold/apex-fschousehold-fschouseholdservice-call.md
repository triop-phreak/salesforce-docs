---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 431dcfdbc8d92f73f4d3d2536273bd7553797a43894d584a6b06f0b425dbf845
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fschousehold/apex-fschousehold-fschouseholdservice-call.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fschousehold-fschouseholdservice-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d82b129f39b2abd9227949d947907a786a76f3f63d91b03e7413ba2d29502b5
products:
  - Financial Services
---

# `call(action, args)`

This method calls one of the available FSCHouseholdService actions and passes arguments to that action.

## API Version

59.0

## Signature

`public Object call(String action, Map<String, Object> args)`

## Parameters

- _action_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The action to call. The value must be one of the following action names:

      -   _getAllMembersOfAHousehold_ — Accepts the accountId of a Person Account corresponding to a member of a Household and returns the other Household members.

- _args_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      The first three keys must be input, output, and options. The required keys under input depend on the method the action invokes. All actions require input, output, and options arguments, but these can be empty if the action doesn’t use them.

      -   _getAllMembersOfAHousehold_

          -   _input_ — Wrap the following arguments inside the input argument.

              -   _accountId_ — Maps to the accountId argument of the action being called.

## Return Value

Type: Map\<String, Object>

The return values of the corresponding action:

-   _getAllMembersOfAHousehold_ — Returns all members of the Household.

## Usage

To use this method in an Integration Procedure, specify the class in the Remote Class property, the action in the Remote Method property, and the arguments in the Additional Input property.

