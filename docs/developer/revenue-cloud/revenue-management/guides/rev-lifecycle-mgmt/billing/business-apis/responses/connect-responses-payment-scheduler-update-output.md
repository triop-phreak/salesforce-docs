---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85f815d7c3400bafa53a3c418d92f5823bfd64364de3c75b7ad47e2d84e3233c
title: Payment Scheduler Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-payment-scheduler-update-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-payment-scheduler-update-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b344aeda248b52f4e03320bcfeee950a8c62d88a6bf06a8f8616ca4c8a009771
products:
  - Revenue Cloud
---

# Payment Scheduler Update

Output representation of the details of the updated payment scheduler. This representation covers the updated status value of the specified payment scheduler.

## JSON Example


```nolang
{
  "status": "Active"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`status`|String|Updated status value of the specified payment scheduler.|Big, 64.0|64.0|

Valid values are:

-   `Active`
-   `Canceled`
-   `Draft`
-   `Inactive`

