---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2071680387cb3736a1bfd2f9c4b94a034cac5c32ac022af5a9b31c0380782815
title: VPL360_SubmitSupplementalOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-submitsupplementalorder.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-submitsupplementalorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93ff2564fea6f5081997b3590af95e09541ee11b9928df8da37b056654da1831
products:
  - Media
---

# VPL360_SubmitSupplementalOrder

This Integration Procedure submits the supplemental order created while cancelling an order.

## Sample Input


```nolang
{
    "supplementalOrderId": "8014W000001Zl6JQAS",
    "orderId": "8014W000001Zl6E"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|orderId|Required|
|supplementalOrderId|Required|

## Sample Output


```nolang
{
  "records": [
    {
      "orderStatusValue": "Superseded",
      "Id": "8014W000001Zl6EQAS",
      "vlocity_cmt__IsChangesAllowed__c": false,
      "vlocity_cmt__OrderStatus__c": "Superseded",
      "displaySequence": -1,
      "messages": []
    }
  ],
  "messages": [
    {
      "message": "Cancellation is accepted.",
      "severity": "INFO",
      "code": "309"
    }
  ],
  "totalSize": 1
}

```

## Called By

-   Flows:


    -   Self care: Subscription page, Order Cancellation

-   Components:


    -   LWC: vplS360SelfCareSubscriptionAddOnsList.js

    -   LWC: vplS360SelfCareSubscriptionBasePack.js


## Calls

-   Remote Action:


    -   Class: vlocity_cmt.CpqAppHandler

    -   Method: submitCancelOrder


