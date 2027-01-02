---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93155275e4e1bc18f461c1e666e01a07612adc2116dcddc75986e3e9bc1eba70
title: DRExtractPromo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-drextractpromo.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drextractpromo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec64d13ed9784c32c3ea451bd5b60e13ea57b074c8f0dd474c6a9e325a5ff571
products:
  - Media
---

# DRExtractPromo

This Omnistudio Data Mapper extracts the promotions for specified product codes.

## Sample Input


```nolang
{
    "Id": "a3z4W000000AsXfQAK",
    "ProductCode": "VPL-PlayBundesliga"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|Id|Required|
|ProductCode|Required|

## Sample Output


```nolang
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
      "Id": "a3z4W000000AsXfQAK",
      "Active": true
    }
  ]
}

```

## Called By

-   Workflow: Recommendation

    -   LWC: vplS360Bundesliga.js

        -   Integration Procedure: VPL360_IPExtractPromo

