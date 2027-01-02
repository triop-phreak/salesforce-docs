---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83c2b3dac39f280dcaa3927b2e45679699554528aac46d7570685eff31a9dad4
title: VPL_CSRGetOrderSummaryForAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl-csrgetordersummaryforaccount.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-csrgetordersummaryforaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e28ff5df3327c0aff0b466610f9db0a6ebf933cc70f44a15bdfa4f42971fd266
products:
  - Media
---

# VPL_CSRGetOrderSummaryForAccount

This Integration Procedure fetches the details of an order from the agent console.

## Sample Input


```nolang
{
    "InteractionId": "a1S4W000006A1eAUAS"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|InteractionId|Required|

## Sample Output


```nolang
{
  "OrderSummary": [
    {
      "Status": "Activated",
      "RecurringCharge": 60,
      "OrderTotal": 119,
      "OrderNumber": "00004869",
      "OrderName": "EcommerceOrder",
      "PlacedDate": "2020-12-21",
      "OrchestrationPlanId": "a2y4W0000015uJIQAY",
      "OnetimeCharge": 59,
      "LastModifiedBy": "Manju J",
      "Id": "8014W000000lIY5QAM",
      "FulfilmentStatus": "Activated",
      "CreatedBy": "Subscriber360 Site Guest User",
      "Cancellable": false,
      "AccountName": "John Day"
    }
  ]
}

```

## Called By

-   Flows:


    -   Agent console: Orders tab.


## Calls

-   Data Mapper: VPL-CSRGetOrderStatusfromAcc2


