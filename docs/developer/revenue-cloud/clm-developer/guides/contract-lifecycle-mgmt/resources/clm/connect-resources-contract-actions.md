---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1f3ad9f3863661706b8dab324b80fe8c842dcbdcb734a1e4e5b51fc256c3ecd
title: Contract Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/clm/connect-resources-contract-actions.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-contract-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34325e231109c8b0195204cf2786b83fdb6bab3c9605e89654ae4d099fa62802
products:
  - Salesforce Contracts
---

# Contract Actions

Execute possible actions for a contract based on the status. Actions can trigger work flows and change the status for a contract.

## Resource


```nolang
/connect/clm/contract/$CONTRACT_ID
```

## Available Version

56.0

## HTTP Methods

PATCH

## Example for PATCH


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/clm/contract/${contractId}
```

## Request Body for PATCH

**JSON Example**


```nolang

{
    "actionApiName" : "updateEnvelopeStatus",
...."actionId" : //object state action definition id,
    "actionData":{
        "isUpdateEnvelopeStatusSuccess": true
    }
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`actionApiName`|String|API name for respective contract action.|Optional|57.0|
|`actionId`|String|ID for Object state Action Definition record. For the list of all standard actions supported, refer [Predefined Dynamic (Contract) Actions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_Predefined_Contract_Actions.htm&type=5).|Optional|57.0|
|`actionData`|Map\<String, String>|Action body with supported format string.|Optional|57.0|

**note:** For any request, either `actionApiName` or `actionId` must be passed. If none passed, the application raises an exception.

## Response Body for PATCH

[Generic Output Representation](https://developer.salesforce.com/docs/revenue/responses/connect-responses-generic-output.md)

