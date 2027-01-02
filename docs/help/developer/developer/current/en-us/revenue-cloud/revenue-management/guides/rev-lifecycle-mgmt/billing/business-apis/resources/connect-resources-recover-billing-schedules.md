---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16084e33ea90510493d1e9e32814a01e01de1bd6b295024750ffa5ea64ba71da
title: Billing Schedule Recovery List (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-recover-billing-schedules.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-recover-billing-schedules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d73d7805ac90e9c13d63ca7e18bca3a37db4c931a33f96c6e69a07bc28b02852
products:
  - Revenue Cloud
---

# Billing Schedule Recovery List (POST)

Recover the latest generated invoice associated with the billing schedules in the `Error` or `Processing` status.

Billing schedules include critical details such as the amount to be billed, next billing date, and status. An invoice can be associated with one or more billing schedules. When an invoice is generated or posted, the billing schedules are updated to reflect the accurate state of the invoice. The billing schedules associated with an invoice are marked in the `Error` status if any of the invoicing processes have errors. Use this API to recover the invoice associated with the billing schedules in the `Error` or `Processing` status.

## Special Access Rules

You need the Manage Errors Using Invoice Error Recovery API permission set to use this API.

## Resource


```nolang
/commerce/invoicing/billing-schedules/collection/actions/recover
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/billing-schedules/collection/actions/recover
```

## Available Version

62.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
  {
    "billingScheduleIds": ["44bDU00000000XXYAY"]
  }
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`billing​Schedule​Ids`|String[]|IDs of the billing schedules to recover the invoice for. You can recover one billing schedule per API request.|Required|62.0|

## Response Body for POST

[Billing Schedule Recovery List](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-billing-schedule-recovery-list-output.md)

