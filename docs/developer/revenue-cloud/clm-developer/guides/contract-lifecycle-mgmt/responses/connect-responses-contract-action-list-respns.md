---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91b07bca1196402bad753a6a07ce34cd563485e0291d10903487b9f707122701
title: Contract Action List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-contract-action-list-respns.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-contract-action-list-respns.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5deb5c271347841c3cbc7cd23570b990864573b446558f861f06a47c1c804330
products:
  - Salesforce Contracts
---

# Contract Action List

List of contract actions.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`actions`|[Contract Action[]](connect-responses-contract-action-respons.md)|Specifies list of actions.|Big, 56.0|56.0|
|`contractId`|String|Indicates ID of the contract.|Small, 56.0|56.0|

## JSON Example


```nolang

{
    "actions": [
        {
            "apiName": "cancelContract",
            "uiText": "Cancel Contract"
        },
        {
            "apiName": "submitForApproval",
            "uiText": "Submit for Approval"
        }
    ],
    "contractId": "800RO000000U7FaYAK"
}

```

