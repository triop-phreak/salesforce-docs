---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81f26e321918f984201b117ec8de1e59dfc6c4be3a0d8bcf2dc285d3c42408ea
title: Get Redeemed Coupons (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/resources/connect-resources-redeemed-coupons.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-resources-redeemed-coupons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8102a6165877e0a170d76b341861d653fd811b727107f7f1f426f93e2e5868c3
products:
  - Industry Solutions
---

# Get Redeemed Coupons (GET)

Retrieve coupons already redeemed on a transaction and the promotions those coupons apply to.

## Resource


```nolang
/connect/promotions/redeemed-coupons
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/promotions/redeemed-coupons?transactionId=801xx0000012AbcAAE
```

Where, `YOUR_INSTANCE` is a variable.

## Available Version

68.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`transactionId`|String|Transaction ID used to fetch coupons already redeemed for that transaction.|Optional|68.0|

## Response Body for GET

[Redeemed Coupons Response](https://developer.salesforce.com/docs/industries/cme-dev/responses/connect-responses-redeemed-coupons-list-output.md)

