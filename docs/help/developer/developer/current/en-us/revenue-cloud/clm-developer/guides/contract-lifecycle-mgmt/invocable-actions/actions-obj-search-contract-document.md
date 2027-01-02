---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d7b5230a089b93faf8778e35521747c068c37e647cb12b9e47c154dde78934d
title: Search Contract Document Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/invocable-actions/actions-obj-search-contract-document.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/actions-obj-search-contract-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f133335203e8067613351dac7e40b17ec5f0e456396851abab22571517b2d6af
products:
  - Salesforce Contracts
---

# Search Contract Document Action

Search the latest contract document version based on the user's query.

This action is available in API version 64.0 and later.

## Special Access Rules

To use this action, Contracts AI User permission set is required.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/searchContractDocument`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`contractId`|string|Required. ID of the contract record to use for the search.|
|`searchQuery`|string|Required. Text-based query to use to search contract documents.|
|`resultLimit`|string|Required. Maximum number of text segments that can be returned from the contract search. Each segment represents a relevant portion of a contract document.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`searchResult`|string|Concatenated content of the top segments that match a user query.|

## Example

**POST**

This sample request is for the Search Contract Document action.


```nolang
{
  "inputs": [
    {
      "contractId": "800VW000006142vYAA",
      "searchQuery": "Show me the contract for paper packaging deliveries.",
      "resultLimit": "1000"
    }
  ]
}
```

This sample response is for the Search Contract Document action.


```nolang
{
  "actionName": "searchContractDocument",
  "errors": null,
  "invocationId": null,
  "isSuccess": true,
  "outcome": null,
  "outputValues": {
    "searchResult": "AGREEMENT FOR DELIVERY OF PAPER PACKAGING MATERIALS\n\nThis Agreement...."
  },
  "sortOrder": -1,
  "version": 1
}
```

