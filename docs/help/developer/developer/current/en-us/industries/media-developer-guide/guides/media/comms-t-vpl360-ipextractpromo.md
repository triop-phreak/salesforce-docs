---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0054bb554faf4e81ea5a63a00971b762175f67b5b6c33f50cdc38b4a948b2f63
title: VPL360_IPExtractPromo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-ipextractpromo.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-ipextractpromo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09c337f49f9e108ac7a915964c30c28ce152d52448202cd972b7b6c8d8d6e380
products:
  - Media
---

# VPL360_IPExtractPromo

This Integration Procedure accepts an array of product codes and returns an array of promotions corresponding to the product codes, if any.

## Sample Input


```nolang
{
    "Promo": [
        {
            "ProdCode": "VPL-PlayBundesliga"
        },
        {
            "ProdCode": "VPL-PlayMarvel"
        }
    ]
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|ProdCode|Required|
|Promo|Required|

## Sample Output


```nolang
[
  {
    "promoId": [
      {
        "Promoitem": {
          "SubType": "ADD-ON",
          "Productcode": "VPL-PlayMarvel",
          "ProdName": "PromotionItem__ca3x3h000000LkRm",
          "ProdDescription": "Marvel Universe Movies",
          "Name": "Play Marvel"
        },
        "promocode": "VPLMovie-Promo",
        "promoDescription": "This promotion is for Movies Channels.",
        "Startdate": "2020-07-31T18:30:00.000Z",
        "PromoitemName": "VPLMoviePromo",
        "Id": "a3z4W000000gnY2QAI",
        "Active": true
      }
    ]
  },
  {
    "promoId": [
      {
        "Promoitem": {
          "SubType": "ADD-ON",
          "Productcode": "VPL-PlayBundesliga",
          "ProdName": "PromotionItem__ca3x3h000000LkS6",
          "ProdDescription": "Watch German football League Bundesliga",
          "Name": "Play Bundesliga"
        },
        "promocode": "VPLSports-Promo",
        "promoDescription": "This Promotion is for Sports events.",
        "Startdate": "2020-07-31T18:30:00.000Z",
        "PromoitemName": "VPLSportsPromo",
        "Id": "a3z4W000000gnY3QAI",
        "Active": true
      }
    ]
  }
]	

```

## Called By

-   Flows:


    -   Web shop: Recommendation

-   Components:


    -   LWC: vplS360Bundesliga.js


## Calls

-   Data Mapper: DRExtractfirstPromoItemTest

-   Data Mapper: DRExtractPromo


