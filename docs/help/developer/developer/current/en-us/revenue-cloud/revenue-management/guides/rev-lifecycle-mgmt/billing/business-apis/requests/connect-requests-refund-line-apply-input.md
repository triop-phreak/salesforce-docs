---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c928456dda218b16165666bd24e226877f8271bd3e1b0a696763b83ec85a3bd2
title: Refund Line Apply Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-refund-line-apply-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-refund-line-apply-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9209cebacdba8266941d1c3c4dd1f7923494a458bb204871fe38fc183d592e40
products:
  - Revenue Cloud
---

# Refund Line Apply Input

Input representation of the details of a transaction refund request. This representation outlines the properties of a refund, including the refund amount and ID of the payment or credit memo record that the refund is applied to.

## JSON Example


```nolang
{
  "appliedToId": "0aQR00000004ZkKMAU",
  "amount": 10,
  "effectiveDate": "2020-08-11T07:53:15.000Z",
  "comments": "Payment application."
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`amount`|Double|Amount to refund.|Required|64.0|
|`appliedToId`|String|ID of a payment or credit memo record. The refund is applied to this object.|Required|64.0|
|`comments`|String|Additional details of the refund request.|Optional|64.0|
|`effectiveDate`|String|Date from when the refund is in effect.|Optional|64.0|

