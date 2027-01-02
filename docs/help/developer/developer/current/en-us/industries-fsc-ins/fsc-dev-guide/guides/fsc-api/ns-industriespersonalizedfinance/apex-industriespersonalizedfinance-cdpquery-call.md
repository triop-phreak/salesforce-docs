---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 106d763f04b6f9c2b7603b1a2c662ebe58157699eddde6dd4e898ab393b94cba
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-industriespersonalizedfinance/apex-industriespersonalizedfinance-cdpquery-call.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-industriespersonalizedfinance-cdpquery-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30a36565650548ab6d6b6d42d6c3ff6aa69b18a6ea0c20e7811c09f34ff56b80
products:
  - Financial Services
---

# `call(action, args)`

This method calls one of the available `CDPQuery` actions and passes arguments to that action.

## Signature

`public Object call(String action, Map<String, Object> args)`

## Parameters

- _action_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The action to call. The value must be one of the following actions:

      -   _getCalculatedInsight_ — Invokes the [queryCalculatedInsights](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpQuery_static_methods.htm#apex_ConnectAPI_CdpQuery_queryCalculatedInsights_2) method of the CdpQuery Apex class, specifying only the ciName, orderBy, and filters parameters.
      -   _hasRecordAccess_ — Returns true if the current user has access to the specified Account.
      -   _isPersonAccount_ — Returns true if the specified Account is a Person Account.

- _args_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      The arguments passed to the corresponding action. All actions require input, output, and options arguments, but these arguments can be empty if the action doesn’t use them. Values listed here are for the input argument.

      -   _getCalculatedInsight_ — Accepts calculatedInsightName, orderBy, and filters keys.
      -   _hasRecordAccess_ — Accepts an AccountId.
      -   _isPersonAccount_ — Accepts an AccountId.

## Return Value

Type: Map\<String, Object>

The return values of the corresponding action, returned in the output argument.

-   _getCalculatedInsight_ — Returns the data property from a [CdpQueryOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_query_output.htm) object under the calculatedInsightData key.
-   _hasRecordAccess_ — Returns true in the hasRecordAccess key if the current user has access to the specified Account. Returns an additional errorMessage key if hasRecordAccess is false.
-   _isPersonAccount_ — Returns true in the isPersonAccount key if the specified Account is a Person Account. Returns an additional errorMessage key if isPersonAccount is false.

## Usage

To use this method in an Integration Procedure, specify the class in the Remote Class property, the action in the Remote Method property, and the arguments in the Additional Input property.

