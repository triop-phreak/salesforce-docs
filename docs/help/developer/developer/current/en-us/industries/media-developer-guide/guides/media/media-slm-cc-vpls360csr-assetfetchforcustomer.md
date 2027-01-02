---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e8c5cb697fa46b6008970fe9fa8866cd21f5baa4f99fb7f090b554dd239d2c2
title: vpls360csr_AssetFetchForCustomer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360csr-assetfetchforcustomer.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-assetfetchforcustomer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d6c312084a9b8591b804d5abf681b5ea29acaa7947c2eaec4cf66e89328e1d0
products:
  - Media
---

# vpls360csr_AssetFetchForCustomer

This Integration Procedure is used in the agent console, to fetch all the assets and order items, and the total subscription amount for an account.

## Sample Input


```nolang
{
    ""ContextId"": ""a1S4W000006A1eAUAS""
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|ContextId|Required|

## Sample Output


```nolang
{
  "AccountId": "0014W00002BvqD1QAJ",
  "AssetInfo": {
    "Asset": [
      {
        "BillCycleDate": "",
        "TotalCost": "$60.00/Mo",
        "Recurrence": "Monthly",
        "CommitmentEndDate": "N/A",
        "BaseCancellationInProgress": false,
        "Type": "CONTAINER",
        "Subtype": "BASE-BUNDLE",
        "ProductCode": "VPL-Platform",
        "Price": "$0 /Mo",
        "PossibleAction": "CANCEL-ADDON",
        "Name": "Platform",
        "LatestBaseRecord": false,
        "DisableAction": false,
        "CustomAssetStatus": "Active",
        "AssetId": "02i4W000005CDN7QAO"
      }
],
    "TotalCost": "$60.00/Mo",
    "DeviceCount": 2,
    "AddOnCount": 2
  },
  "OrderItemInfo": [
    {
      "CustomAssetStatus": "Sample",
      "Price": "$ /Mo"
    }
  ]
}

```

## Called By

-   Flows:


    -   Agent console: Subscription page


## Calls

-   Integration Procedure Action: VPL360_AssetFetch


