---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93060a3adaf429ba43156655bb084b927c3d41b1964b5760e734712be6be8b01
title: Refund Application
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-refund-application-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-refund-application-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: daa1ceb62f6e4385565b8e8d5c4a046865d58e850cd1334a2e20fc2a919e3990
products:
  - Revenue Cloud
---

# Refund Application

Output representation of a single refund application record created by the refund against a credit memo API.

## JSON Example


```nolang
{
  "applicationId": "4sFxx00000002ppEAA",
  "appliedToId": "a1Yxx0000004C95"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`application​Id`|String|ID of the created application junction entity (`CreditMemoRefund` or `CreditMemoLineRefund`).|Big, 68.0|68.0|
|`applied​To​Id`|String|ID of the record that the refund was applied to (the credit memo or a credit memo line).|Big, 68.0|68.0|

