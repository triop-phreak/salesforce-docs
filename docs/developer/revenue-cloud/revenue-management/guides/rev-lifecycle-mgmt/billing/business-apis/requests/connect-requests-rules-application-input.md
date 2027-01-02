---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d79b27fd4baa45c6ef15308566b4e8507837a3e335e6630895e2eb4e1fcbc773
title: Rules Application Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-rules-application-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-rules-application-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a753feeee9a1d26cf835253f1223a8031560422aa00e2da4d71ebabd1ed0f46
products:
  - Revenue Cloud
---

# Rules Application Input

Input representation for applying payments and credits to invoices based on rules.

## JSON Example


```nolang
{
  "accountId": "001xx000003DGbQAAW",
  "targetDate": "2024-01-15"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|ID of the account to perform the settlement of payments and credits against invoices in adherence with the applied rules.|Required|66.0|
|`targetDate`|String|The date used to select invoices and invoice lines with a posted date equal to or later than the target date to apply payments and credits.|Optional|66.0|

