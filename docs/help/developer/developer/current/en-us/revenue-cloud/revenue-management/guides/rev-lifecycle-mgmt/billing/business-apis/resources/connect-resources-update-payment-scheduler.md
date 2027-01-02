---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f221d7b2f14780f101d7c0b78a1844adbfb11f2a14b27aefbeb27c81e88ec826
title: Payment Scheduler Update (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-update-payment-scheduler.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-update-payment-scheduler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99a763e0c352c90203426765afdcc73092015a3000515475598c3b1b56737a16
products:
  - Revenue Cloud
---

# Payment Scheduler Update (PATCH)

Activate or deactivate a payment scheduler. You can set the status of a payment scheduler to `Active`, `Canceled`, `Draft`, or `Inactive`.

## Special Access Rules

You need the Payment Ops permission set to use this API.

## Resource


```nolang
/commerce/payments/payment-schedulers/{billingBatchSchedulerId}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/payments/payment-schedulers/5BSxx0000004TwGGAU
```

## Available Version

64.0

## HTTP Methods

PATCH

## Path Parameter for POST

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`billingBatch​SchedulerId`|String|ID of the payment scheduler record.|Required|64.0|

## Request Body for PATCH

**JSON Example**

**JSON Example**


```nolang
{
  "status": "Active"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`status`|String|Status that must be set to activate or deactivate a payment scheduler.|Required|64.0|

Valid values are:

-   `Active`
-   `Canceled`
-   `Draft`
-   `Inactive`

## Response Body for PATCH

[Payments Scheduler Update](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-payment-scheduler-update-output.md)

