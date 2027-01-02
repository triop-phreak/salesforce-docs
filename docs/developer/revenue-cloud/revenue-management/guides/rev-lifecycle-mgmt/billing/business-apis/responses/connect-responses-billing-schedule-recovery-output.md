---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a91c8763b957c15ef2a3cc30097a8e12b311b51375028002ac098bac988080c3
title: Billing Schedule Recovery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-billing-schedule-recovery-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-billing-schedule-recovery-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d0c25eb1f75cd9c449947248c9565c8a69d503a2767799b4eeb4b7037a71dbc
products:
  - Revenue Cloud
---

# Billing Schedule Recovery

Output representation of the details of the recovered billing schedules.

## JSON Example


```nolang
    "billingSchedules": [
        {
          "billingScheduleId": "44bDU00000000XX",
          "billingScheduleStatus": "ReadyForInvoicing"
        }
    ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`billing​Schedule​Id`|String|ID of the billing schedule.|Big, 62.0|62.0|
|`billing​Schedule​Status`|String|Flag that indicates the billing schedule status.|Big, 62.0|62.0|

