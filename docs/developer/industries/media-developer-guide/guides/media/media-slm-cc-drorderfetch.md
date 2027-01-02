---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca702198df02225b1e9386343da7b1332fefe2f6d20cb85520baa6b36e826d7f
title: DROrderFetch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-drorderfetch.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drorderfetch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cd80ff3d25f496e3abe5bbda89e589ccf19dbf779c40068d3c8e6daf9768aeb
products:
  - Media
---

# DROrderFetch

This Omnistudio Data Mapper is used to fetch the order line items for an account.

## Sample Input


```nolang
{
    "AccountId": "0014W000029kBVyQAM"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|

## Sample Output


```nolang
{
  "Item": [
    {
      "orderId": "8014W000000lIcRQAU",
      "itemId": "8024W000000iF3cQAE",
      "Subtype": "ADD-ON",
      "ProductCode": "VPL-NetflixPremium",
      "Price": "$7.50 /Mo",
      "PossibleAction": "REMOVE-PRODUCT",
      "Name": "Netflix Premium",
      "CustomAssetStatus": "In Progress"
    },
    {
      "orderId": "8014W000000lIcRQAU",
      "itemId": "8024W000000iF3XQAU",
      "Subtype": "SERVICE",
      "ProductCode": "VPL-ScreenPlus",
      "Price": "$10.00 /Mo",
      "PossibleAction": "REMOVE-PRODUCT",
      "Name": "Screen Plus",
      "CustomAssetStatus": "In Progress"
    }
]
}
```

## Called By

-   Workflow: Self care Subscription page


    -   LWC: VplS360SelfCareLanding.js


        -   Integration Procedure: VPL360_AssetFetch


