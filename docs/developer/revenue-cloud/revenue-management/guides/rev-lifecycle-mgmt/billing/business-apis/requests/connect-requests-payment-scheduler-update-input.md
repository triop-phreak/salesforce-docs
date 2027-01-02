---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3fb5865b8bddbcfe11d52ce88034745ef2564f6113c1a2a4b583600ca2291ca
title: Payment Scheduler Update Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-payment-scheduler-update-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-payment-scheduler-update-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2c26965d314441307374f769fc9d0f45e351b4af7d5239d3439de3e242398f6
products:
  - Revenue Cloud
---

# Payment Scheduler Update Input

Input representation of the details of the request to update the status of a payment scheduler. This representation defines the status of a payment scheduler, which can be set to Active, Canceled, Draft, or Inactive.

## JSON Example

**JSON Example**


```nolang
{
  "status": "Active"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`status`|String|Status that must be set to activate or deactivate a payment scheduler.|Required|64.0|

Valid values are:

-   `Active`
-   `Canceled`
-   `Draft`
-   `Inactive`

