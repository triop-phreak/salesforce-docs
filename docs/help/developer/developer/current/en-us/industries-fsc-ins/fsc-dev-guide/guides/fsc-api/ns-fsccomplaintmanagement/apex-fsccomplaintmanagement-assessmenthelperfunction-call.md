---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b098bfd2f9310df894c5aafbdcd4ed15e1c4a95a105b1ebee73e3b5a8612254
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fsccomplaintmanagement/apex-fsccomplaintmanagement-assessmenthelperfunction-call.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccomplaintmanagement-assessmenthelperfunction-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc53ddc118bc680c285188d4d44e6bea403a7118a7b0885c729c0a3fae8917c4
products:
  - Financial Services
---

# `call(action, args)`

This method calls one of the available `AssessmentHelperFunction` actions and passes arguments to that action.

## Signature

`public Object call(String action, Map<String, Object> args)`

## Parameters

- _action_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The action to call. The only action is deleteAssessmentResponses.

      -   _deleteAssessmentResponses_ — Deletes the Assessment object with the specified Assessment ID along with all the related assessment responses.

- _args_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      The arguments passed to the corresponding action. All actions require input, output, and options arguments, but these arguments can be empty if the action doesn’t use them. Values listed here are for the input argument.

      -   _deleteAssessmentResponses_ — Accepts an AssessmentId.

## Return Value

Type: Map\<String, Object>

The return values of the corresponding action, returned in the output argument.

-   _deleteAssessmentResponses_ — Returns null.

## Usage

To use this method in an Integration Procedure, specify the class in the Remote Class property, the action in the Remote Method property, and the arguments in the Additional Input property.

