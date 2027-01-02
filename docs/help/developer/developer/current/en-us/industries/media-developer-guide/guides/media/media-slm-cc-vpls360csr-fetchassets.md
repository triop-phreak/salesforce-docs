---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d89005f88035571b2b7dfa03c0480127af6cfe4321998828ce78193fb4e40f47
title: vpls360csr_FetchAssets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360csr-fetchassets.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-fetchassets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea23cf252ae33eeab2582f384412207c4aa1cf8203da41af587a4674303e1be0
products:
  - Media
---

# vpls360csr_FetchAssets

This Integration Procedure gets all the assets of an account and the total cost of the subscription.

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
}

```

## Called By

-   Flows:


    -   Agent console: Page tab

-   Components:


    -   Omniscript: vpls360csr_BuyAddonsV3_English


## Calls

-   Data Mapper: vpls360Csr-FetchAccountFromInteraction

-   Data Mapper: GetAccountAssets


