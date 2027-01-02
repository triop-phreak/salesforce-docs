---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bc49fae54510035e28883aed5cd7a3a7815597bff3db7657cce1aa0e845917c
title: Billing Schedule Recovery Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-billing-schedule-recovery-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-recovery-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35aa87a556cc1398425f08ef45cf31cd26aef07b5887fbee964a53ab2d2e82ca
products:
  - Revenue Cloud
---

# Billing Schedule Recovery Input

Input representation of the details of the billing schedules to recover the associated invoice.

## JSON Example


```nolang
  {
    "billingScheduleIds": ["44bDU00000000XXYAY"]
  }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`billing​Schedule​Ids`|String[]|IDs of the billing schedules to recover the invoice for. You can recover one billing schedule per API request.|Required|62.0|

