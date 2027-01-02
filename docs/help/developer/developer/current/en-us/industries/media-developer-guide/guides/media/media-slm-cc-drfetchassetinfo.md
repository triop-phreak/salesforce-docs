---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c1c6f9d62a84bef18beb7d5fe6f0cd6ace5d6a81feff3bdaf948c3a073590f6
title: DRFetchAssetInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-drfetchassetinfo.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drfetchassetinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aa83eb8238eb458cddd95ec55b7a57431880778b79d6286075a74b00170a6b3
products:
  - Media
---

# DRFetchAssetInfo

This Omnistudio Data Mapper fetches the asset information for the account associated with the specified asset and account IDs.

## Sample Input


```nolang
{
    "accountId": "0014W00002BvIXk",
    "assetId": "02i4W000005CDKPQA4"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|accountId|Required|
|assetId|Required|

## Sample Output


```nolang
{
  "isSignature": false,
  "isPromoPresent": false,
  "NextBillDate": "2021-01-16",
  "RootAssetId": "02i4W000005CDKPQA4",
  "Id": "02i4W000005CDKPQA4",
  "BillCycleDate": 18
}
```

## Called By

-   Workflow: Self care Subscription page; Active Asset Cancellation


    -   Integration Procedure: VPL360_CancelAssetItem

-   Workflow: Agent console Change Base Package


    -   OmniScript: vpls360csrChangeBasePackage


        -   Integration Procedure: VPL360_CSRBasePackageChange


