---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf97312f2356a98399107561ff6c0644e07c05506163f12e1558f15c0b20ff1b
title: Refund Line Apply (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-apply-refund-to-payment.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-apply-refund-to-payment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79b719c2d7a143e2c2e5bd671fae8367f585fd1b24d45ec4b3ca830be7cb372e
products:
  - Revenue Cloud
---

# Refund Line Apply (POST)

Make a refund transaction against a payment.

## Resource


```nolang
/commerce/billing/refunds/{refundId}/actions/apply
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/billing/refunds/{0cbVc0000000G4nIAE}/actions/apply
```

## Available Version

64.0

## HTTP Methods

POST

## Path Parameter for POST

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`refundId`|String|ID of the refund record.|Required|64.0|

## Request Body for POST

**JSON Example**


```nolang
{
  "appliedToId": "0aQR00000004ZkKMAU",
  "amount": 10,
  "effectiveDate": "2020-08-11T07:53:15.000Z",
  "comments": "Payment application."
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`amount`|Double|Amount to refund.|Required|64.0|
|`appliedToId`|String|ID of a payment or credit memo record. The refund is applied to this object.|Required|64.0|
|`comments`|String|Additional details of the refund request.|Optional|64.0|
|`effectiveDate`|String|Date from when the refund is in effect.|Optional|64.0|

## Response Body for POST

[Refund Line Apply](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-refund-line-apply-output.md)

