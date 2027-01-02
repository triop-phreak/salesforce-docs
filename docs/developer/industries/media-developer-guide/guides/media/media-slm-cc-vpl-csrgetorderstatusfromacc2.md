---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec41e2d4d1d6ef78731bada77f8510de1edee22ed0f5b63f8066da43ecb253d1
title: VPL-CSRGetOrderStatusfromAcc2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl-csrgetorderstatusfromacc2.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-csrgetorderstatusfromacc2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e416c6bf1f8c279058659490cf3d650bcca12c0f89d487c7db023fb39513fd9
products:
  - Media
---

# VPL-CSRGetOrderStatusfromAcc2

This Omnistudio Data Mapper is used in the agent console to extract the order information and status for an account.

## Sample Input


```nolang
{
    "InteractionId": "a1S4W000006A2DPUA0"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|InteractionId|Required|

## Sample Output


```nolang
{
  "Order": [
    {
      "Status": "Ready To Submit",
      "RecurringCharge": 7.5,
      "PlacedDate": "2020-12-22",
      "OrderTotal": 7.5,
      "OrderNumber": "00004888",
      "OnetimeCharge": 0,
      "LastModifiedBy": "Manju J",
      "Id": "8014W000000lIaQQAU",
      "FulfilmentStatus": "Draft",
      "CreatedBy": "Manju J",
      "Cancellable": false,
      "AccountName": "Jhonny Villiers"
    },
    {
      "Status": "Scheduled",
      "RecurringCharge": 10,
      "PlacedDate": "2020-12-21",
      "OrderTotal": 10,
      "OrderNumber": "00004881",
      "OnetimeCharge": 0,
      "LastModifiedBy": "Manju J",
      "Id": "8014W000000lIZmQAM",
      "FulfilmentStatus": "Draft",
      "CreatedBy": "Manju J",
      "Cancellable": true,
      "AccountName": "Johnny Villiers"
    }
]
}
```

## Called By

-   Workflow: Agent console Orders tab


    -   Integration Procedure: VPL_CSRGetOrderSummaryForAccount


