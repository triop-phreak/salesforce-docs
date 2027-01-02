---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47c9e05101719a0a752cb12a40e3de42d6ecdd645114613db58191b484515d6d
title: Preview Approval (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/advanced-approvals/business-apis/resources/connect-resources-preview-approvals.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-preview-approvals.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20ccc81385df9dc55b9e5bc338221fbfe096d72d399d9bf6304e734ad7ebed88
products:
  - Revenue Cloud
---

# Preview Approval (POST)

Preview the approval levels of a record and associated level details, approval chains, approvers, and conditions before you submit the record for an approval.

For example, a sales rep working on a quote can preview the approval levels for a quote before submitting the quote for approval.

## Resource


```nolang
/connect/advanced-approvals/approval-submission/preview
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/advanced-approvals/approval-submission/preview
```

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`flowApiName`|String|API name of the auto-launched flow.|Required|65.0|
|`objectApiName`|String|API name of the object to preview the approvals for.|Required|65.0|
|`recordId`|String|ID of the record to preview the approvals for.|Required|65.0|
|`inputParameters`|Map\<String, Object>|List of input parameters to preview.|Optional|67.0|

## Response Body for POST

[Preview Approval](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-preview-approval-output.md)

