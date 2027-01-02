---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8361827db68a62d0d9b62c7f187b834b7d6f212070fa5f7ee2bf5c6e22b804ee
title: Contract Action Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-contract-action-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-contract-action-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3257579226b3e3858c025bde43a81ee86f522301490ab61fe9bf22a63db4b0b
products:
  - Salesforce Contracts
---

# Contract Action Input

Input to get action details for the contract.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`actionApiName`|String|API name for respective contract action.|Optional|57.0|
|`actionId`|String|ID for Object state Action Definition record. For the list of all standard actions supported, refer [Predefined Dynamic (Contract) Actions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_Predefined_Contract_Actions.htm&type=5).|Optional|57.0|
|`actionData`|Map\<String, String>|Action body with supported format string.|Optional|57.0|

**note:** For any request, either `actionApiName` or `actionId` must be passed. If none passed, the application raises an exception.

## JSON Example


```nolang

{
    "actionApiName" : "updateEnvelopeStatus",
...."actionId" : //object state action definition id,
    "actionData":{
        "isUpdateEnvelopeStatusSuccess": true
    }
}
```

