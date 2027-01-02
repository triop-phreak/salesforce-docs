---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b9936e63c838aee4c1a8c32e4780b8e395f9f8ee650ada1a80bf94458f55095
title: VPL360_UpdateBasketOnCart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-updatebasketoncart.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-updatebasketoncart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d047c303506760ca1df3df8a5b393106283964f87cdbc5663183d6ab23c1178
products:
  - Media
---

# VPL360_UpdateBasketOnCart

This Integration Procedure updates the basket key for the omnichannel cart in the self care portal in case of a new shopping journey.

## Sample Input


```nolang
{
    "AccountId": "0014W00002BgGWBQA3",
    "BasketUrl": "https://qe-tso-cmt-16cf8f92698-16e825a30e7.force.com/services/apexrest/vlocity_cmt/v3/catalogs/DEVICES/basket/61a47e9985fcfbc4c092068be11cc3c8"
}	

```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|
|BasketUrl|Required|

## Sample Output


```nolang
{
  "UpdateBasketKeyResponse": true
}

```

## Called By

-   Flows:


    -   Self care: Shopping flow ShopAddon/ShopBasepack

-   Components:


    -   LWC: VPLS360SelfCareSelectedAddons.js

    -   LWC: VPLS360SelfCareShopAddonBundles.js

    -   LWC: VPLS360SelfCareShopAddonsChannels.js


## Calls

-   Data Mapper: Post: VPL-UpdateBasketUrlOnCartObject


