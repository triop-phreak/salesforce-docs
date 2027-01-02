---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 877ef367b6c6e791b2cfda08fe5f54a31b6301e76dfcb8f30217d8956fc82509
title: Issue Insurance Brokerage Policy Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/invocable-actions/actions-obj-issue-ins-brokerage-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-issue-ins-brokerage-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f1094236e1e0a2214eb9b2782753abb95440fec19b761e7d4026479c13dbc0e
products:
  - Insurance
---

# Issue Insurance Brokerage Policy Action

Issue an insurance brokerage policy by specifying the policy ID.

This action is available in API version 67.0 and later.

## Special Access Rules

The Issue Insurance Brokerage Policy action is available in Enterprise, Unlimited, and Developer Editions where Financial Service Cloud and Insurance Brokerage are enabled. To use this action, you need the Insurance Brokerage User permission set.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/issueInsBrokeragePolicy`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`inputRep`|Apex-defined|Required. An Apex ConnectApi__IssueBrokeragePolicyIAInputRep record that contains the ID of the insurance brokerage policy to issue.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`transactionId`|string|Transaction ID that's generated during the policy issuance operation.|

## Example

**POST**

This sample request is for the Issue Insurance Brokerage Policy action.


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
// Create the standard Invocable Action for issuing a brokerage policy
Invocable.Action action = Invocable.Action.createStandardAction('issueInsBrokeragePolicy');

// Instantiate the input object
ConnectApi.IssueBrokeragePolicyIAInputRep input = new ConnectApi.IssueBrokeragePolicyIAInputRep();

// Required: Set the Policy ID of the brokerage policy to be issued
input.policyId = '0YjXX0000000001';

// Set the invocation parameter and invoke
action.setInvocationParameter('issueBrokeragePolicyIAInputRep', input);
List<Invocable.Action.Result> results = action.invoke();

System.debug('Issue Brokerage Policy Invocable Action result = ' + results);
```

This is the sample response for the Issue Insurance Brokerage Policy action.


```nolang
[
  {
    "actionName": "issueInsBrokeragePolicy",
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

