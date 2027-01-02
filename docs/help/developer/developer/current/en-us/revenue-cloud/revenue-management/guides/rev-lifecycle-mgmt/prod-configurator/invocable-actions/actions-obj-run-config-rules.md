---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86bebe5d83f89830f5e9f97d710f73a793f7da6709e7c466921cc63493ded642
title: Run Config Rules Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/invocable-actions/actions-obj-run-config-rules.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-run-config-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b07256446bb187503956b69d00a09388278a46baeb946190419994c562c47cec
products:
  - Revenue Cloud
---

# Run Config Rules Action

Run rules for a specific quote or order based on a context ID or transaction ID, and process other steps that are part of the configuration directly within a Flow. This action decouples rule execution from configurations to enable independent execution of rules and for easier retrieval of responses.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/runConfigRules` If you’re calling this invocable action from an external website, include the site name in the URI. `<siteName>/services/data/v68.0/actions/standard/runConfigRules`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`transactionContextId`|string|Unique identifier for the transaction context.|
|`transactionId`|string|Required. Unique identifier for the transaction.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`configRuleResult`|Apex-defined|An `runtime_industries_cpq.ConfigRuleResult` record that contains the configuration rule execution results including validation messages, product recommendations, visibility rules, and errors from rule processing.|
|`transactionContextId`|string|Unique identifier for the transaction context.|

## Example

**POST**

This example shows a sample request to run rules for the specified quote based on the transaction context ID and transaction ID.


```nolang
{
  "inputs": [
    {
      "transactionContextId": "008d27d7-e004-4906-a949-ee7d7c323c77",
      "transactionId": "0Q0DU0000005tJh0AI"
    }
  ]
}
```

This example shows a sample successful response.


```nolang
[
  {
    "actionName": "runConfigRules",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "transactionContextId": "0000000p18dq18g0029175793402786243c3d5ea94c241f09c11388ac1b865f9",
      "configRuleResult": {
        "visibilityRules": [
          {
            "stiId": "0QLxx0000004CU0GAM",
            "prcId": "PRC1",
            "attributeId": "Color",
            "attributePicklistValueId": "Red",
            "target": "Attribute",
            "scope": "Product",
            "type": "Hide"
          },
          {
            "stiId": "0QLxx0000004CU0GAM",
            "prcId": "PRC2",
            "attributeId": "Size",
            "attributePicklistValueId": "Large",
            "target": "Attribute",
            "scope": "Bundle",
            "type": "Disable"
          }
        ],
        "transactionContextId": "0000000p18dq18g0029175793402786243c3d5ea94c241f09c11388ac1b865f9",
        "productRecommendationRules": [
          {
            "referenceId": "CORE_BUNDLE_001",
            "productIds": [
              "01t000000001234",
              "01t000000005678"
            ]
          }
        ],
        "messageRules": [
          {
            "stiId": "0QLxx0000004CU0GAM",
            "severity": "INFO",
            "messages": [
              "Product configuration validated successfully"
            ]
          },
          {
            "stiId": "0QLxx0000004CU0GAM",
            "severity": "INFO",
            "messages": [
              "All required attributes are configured"
            ]
          },
          {
            "stiId": "0QLxx0000004CU0GAM",
            "severity": "INFO",
            "messages": [
              "Bundle compatibility check passed"
            ]
          }
        ],
        "errors": []
      }
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

Here's a sample input to call this invocable action by using `transactionContextId` property from Apex code.


```nolang
// Create the invocable action with namespace
Invocable.Action action = Invocable.Action.createStandardAction('runConfigRules');
            
// Set input parameters using setInvocationParameter
String contextId = '008d27d7-e004-4906-a949-ee7d7c323c77';
System.debug('Setting transactionContextId parameter with value: ' + contextId);
            
// Use the exact parameter name format from the debug output
action.setInvocationParameter('transactionContextId', contextId);
            
// Debug the action parameters
System.debug('Action parameters: ' + action);
            
// Execute the action
System.debug('Invoking action...');
List<Invocable.Action.Result> results = action.invoke();
            
System.debug('Number of results: ' + results.size());
```

