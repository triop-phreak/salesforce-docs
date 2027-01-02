---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c82bccf6fe726af391f56c8ce03e698a227be35a7fb7d90d6d78cd4964bb693
title: VPL360_OfferDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-offerdetails.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-offerdetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4b7633a6042618dce76229c6fdd31646276620dba8568eb31e40ce43dfcf23d
products:
  - Media
---

# VPL360_OfferDetails

This Integration Procedure fetches the details of offers which the customer has not already purchased in the self care portal.

## Called By

-   Flows:


    -   Self care: Shopping flow ShopAddon/ShopBasepack

-   Components:


    -   LWC: VPLS360SelfCareShopAddOns.js


## Calls

-   Remote Action: GetResponse


    -   Class: VPLS360ShopAddOn

    -   Method: trimjsonnode


