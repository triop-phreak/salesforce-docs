---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1555038ac9922300ade6cb75e06b82dd1c9cdb8addfa760dfc71d350b8038eb
title: GetAccountAssets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-getaccountassets.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-getaccountassets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3a6ffaba960f7a2fe4037548cabbb1dd52a4482fa11a0b0612d6452b71969ee
products:
  - Media
---

# GetAccountAssets

This Omnistudio Data Mapper gets the assets for an account along with the total subscription costs.

## Sample Input


```nolang
{
    "AccountId": "0014W000029kBVyQAM",
    "statusList": [
        {
            "status": "Active"
        },
        {
            "status": "Cancellation In Progress"
        }
    ]
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|
|status|Required|
|statusList|Required|

## Sample Output


```nolang
{
  "Asset": [
    {
      "TotalCost": "$22.50/Mo",
      "Recurrence": "Monthly",
      "CommitmentEndDate": "N/A",
      "BaseCancellationInProgress": false,
      "Type": "PACKAGE",
      "Subtype": "BASE",
      "ProductCode": "VPL-Play",
      "Price": "$15.00 /Mo",
      "PossibleAction": "CANCEL-ADDON",
      "Name": "Play",
      "LatestBaseRecord": true,
      "DisableAction": false,
      "CustomAssetStatus": "Active",
      "BillCycleDate": "31-December-2020",
      "AssetId": "02i4W000005CDNdQAO"
    },
    {
      "TotalCost": "$22.50/Mo",
      "Recurrence": "Monthly",
      "CommitmentEndDate": "N/A",
      "BaseCancellationInProgress": false,
      "Type": "GENERAL",
      "Subtype": "ADD-ON",
      "ProductCode": "VPL-NetflixPremium",
      "Price": "$7.50 /Mo",
      "PossibleAction": "CANCEL-ADDON",
      "Name": "Netflix Premium",
      "LatestBaseRecord": false,
      "DisableAction": false,
      "CustomAssetStatus": "Active",
      "BillCycleDate": "31-December-2020",
      "AssetId": "02i4W00000GC1GdQAL"
    }
  ],
  "TotalCost": "$22.50/Mo",
  "DeviceCount": 1,
  "AddOnCount": 1
}
```

## Called By

-   Workflow: Self care Subscription Page


    -   LWC: VplS360SelfCareLanding.js


        -   Integration Procedure: VPL360_AssetFetch

-   Workflow: Agent console Subscription Page, Tab


    -   Omniscript: vpls360csr_BuyAddonsV3_English


        -   Integration Procedure: vpls360Csr_FetchAssets

-   Workflow: Agent console Change Base Package


    -   Omniscript: vpls360csrChangeBasePackage


        -   Integration Procedure: VPL360_CsrBasePackPosttocart


