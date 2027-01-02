---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7027cf5ab68f404a9e89636712f85c2ec5135851807d751db811024c63eb370
title: Preview Approval Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/advanced-approvals/business-apis/requests/connect-requests-preview-approval-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-preview-approval-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7e04524c18c4634837803b0516436f82083f799130535bb41ea5f2e1fd93691
products:
  - Revenue Cloud
---

# Preview Approval Input

Input representation of the details of the request to preview an approval.

## JSON Example


```nolang
{
  "flowApiName": "QuoteApprovals",
  "objectApiName": "Quote",
  "recordId": "0Q0DU0000005HZC0A2",
  "inputParameters": {
    "approverComments": "Submitted for approval",
    "requestType": "Standard"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`flowApiName`|String|API name of the auto-launched flow.|Required|65.0|
|`objectApiName`|String|API name of the object to preview the approvals for.|Required|65.0|
|`recordId`|String|ID of the record to preview the approvals for.|Required|65.0|
|`inputParameters`|Map\<String, Object>|List of input parameters to preview.|Optional|67.0|

