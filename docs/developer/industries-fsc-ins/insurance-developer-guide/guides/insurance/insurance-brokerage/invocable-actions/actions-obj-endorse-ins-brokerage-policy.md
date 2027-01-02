---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e27e4534139e1bdb92884729244da19ffeb9ebaf8b0b5c300c1b062dc2e4fa3c
title: Endorse Insurance Brokerage Policy Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/invocable-actions/actions-obj-endorse-ins-brokerage-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-endorse-ins-brokerage-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: baa548040f03d761e41bffc8720b3cd2c1541ae7b4192238c8d5f6dfce292b00
products:
  - Insurance
---

# Endorse Insurance Brokerage Policy Action

Complete an in-progress endorsement of an insurance brokerage policy.

This action is available in API version 67.0 and later.

## Special Access Rules

The Endorse Insurance Brokerage Policy action is available in Enterprise, Unlimited, and Developer Editions where Financial Service Cloud and Insurance Brokerage are enabled. To use this action, you need the Insurance Brokerage User permission set.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/endorseInsBrokeragePolicy`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`inputRep`|Apex-defined|Required. An Apex ConnectApi__EndorseBrokeragePolicyIAInputRep record that contains the ID of the insurance brokerage policy to endorse.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`transactionId`|string|Transaction ID that's generated during the policy endorsement process.|

## Example

**POST**

This sample request is for the Endorse Insurance Brokerage Policy action.


```nolang
{
  "inputs": [
    {
      "inputRep": {
        "policyId": "0YjXX0000000001"
      }
    }
  ]
}
```

This is a sample request to call this invocable action from Apex code.


```nolang
// Create the standard Invocable Action for endorsing a brokerage policy
Invocable.Action action = Invocable.Action.createStandardAction('endorseInsBrokeragePolicy');

// Instantiate the input object
ConnectApi.EndorseBrokeragePolicyIAInputRep input = new ConnectApi.EndorseBrokeragePolicyIAInputRep();

// Required: Set the Policy ID of the brokerage policy to be endorsed
input.policyId = '0YjXX0000000001';

// Set the invocation parameter and invoke
action.setInvocationParameter('endorseBrokeragePolicyIAInputRep', input);
List<Invocable.Action.Result> results = action.invoke();

System.debug('Endorse Brokerage Policy Invocable Action result = ' + results);
```

This is the sample response for the Endorse Insurance Brokerage Policy action.


```nolang
[
  {
    "actionName": "endorseInsBrokeragePolicy",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "transactionId": "txn_abc123def456"
    },
    "sortOrder": -1,
    "version": 1
  }
]

```

