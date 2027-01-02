---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c73680c97386cc5db360973d7a127dfff0cff03b3b5eb598f883bd1ce76b66d5
title: ConnectApi.CreditMemoApplyInputRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-credit-memo-apply.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-credit-memo-apply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07704f41fd8f306e91442419cabd7e8551f12a3de21e57420096153ecb4ee351
products:
  - Revenue Cloud
---

# ConnectApi.CreditMemoApplyInputRequest

Input representation of the request to apply a credit memo to an invoice.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`applications`|List\<[ConnectApi.ApplicationsRequest](https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-credit-memo-apply-application.md)>|List of one or more applications to apply the credit memo for. Each application represents an invoice that’s credited by using the balance of the specified credit memo.|Required|62.0|
|`creditMemoId`|String|ID of the credit memo record.|Required|62.0|

