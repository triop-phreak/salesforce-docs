---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb065f7bc32690086c3c2326384540702f77992180189380f157b97f3765d0d8
title: Insurance Billing Schedules Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/requests/connect-requests-insurance-billing-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-billing-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31eda58fbd992c75d9824a0e78175674a0349a640ff06ec0b8534628aa26f80f
products:
  - Insurance
---

# Insurance Billing Schedules Input

Details for creating billing schedules from an insurance transaction.

## JSON Example


```nolang
{
  "insPolicyTransactionId": "0k9xx0000000001AAA"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`insPolicy​TransactionId`|String|ID of the insurance policy transaction record to get related transaction details and billing configuration.|Required|66.0|

