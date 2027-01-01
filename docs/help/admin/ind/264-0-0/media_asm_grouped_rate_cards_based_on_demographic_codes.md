---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86352f8fae946c13ca26b1898996d39d6dc34458b709e37c47b6925c7945c242
title: About Grouped Rate Cards Based on Demographic Codes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_grouped_rate_cards_based_on_demographic_codes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_grouped_rate_cards_based_on_demographic_codes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bcc95ff25daa267a982b84db2044c1fb07e3078aed2070c744dfcea09d495db
description: Advertising Sales Management provides some ready-to-use channel-based grouped rate cards out of the box. For these rate cards, the demographic code, either primary or secondary, is the group key.
products:
  - Media
release: "264"
---
# About Grouped Rate Cards Based on Demographic Codes

Advertising Sales Management provides some ready-to-use channel-based grouped rate cards out of the box. For these rate cards, the demographic code, either primary or secondary, is the group key.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

These sample rate cards are available in your Advertising Sales Management org.

- TVPrimaryRateCard uses the primary demographic code as the group key. Deploy the [TVPrimaryRateCard decision matrix definition file](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001X2bx/hlO3O6yvuxsfnoy31ddOIH6st_HG186UAaGcUp2Zl3E).
- TVSecondaryRateCard uses the secondary demographic code as the group key. Deploy the [TVSecondaryRateCard decision matrix definition file](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001X2dZ/P0QjLjpHmbIz5lPxYskYomD01Ufc6WiiwNh2Dg7WxEE).

After you [deploy expression sets and decision matrices](https://help.salesforce.com/s/articleView?id=ind.media_asm_deploy_expression_sets_and_decision_matrices.htm&language=en_US) in your Advertising Sales Management org, the AdSalesPricing expression set and the sample rate cards are available in your org.

Here are the supporting files for grouped rate cards:

 
| File | Description |
| --- | --- |
| Empty Primary Demographic Code | Sample rate card without a demographic code. |
| Secondary Rate Card HNY201 | Sample rate card with HNY201 as the secondary demographic code. The Secondary Impression and Secondary Ratings fields are autopopulated accordingly. |
| Secondary Rate Card PVA309 | Sample rate card with PVA309 as the secondary demographic code. The Secondary Impression and Secondary Ratings fields are autopopulated accordingly. |
| Secondary Rate Card RWM2583 | Sample rate card with RWM2583 as the secondary demographic code. The Secondary Impression and Secondary Ratings fields are autopopulated accordingly. |
| Primary Rate Card AMG308 | Sample rate card with AMG308 as the primary demographic code. The Secondary Impression and Secondary Ratings fields are autopopulated accordingly. |
| Primary Rate Card FTG103 | Sample rate card with FTG103 as the primary demographic code. The Secondary Impression and Secondary Ratings fields are autopopulated accordingly. |
| Primary Rate Card WJN2554 | Sample rate card with WJN2554 as the primary demographic code. The Secondary Impression and Secondary Ratings fields are autopopulated accordingly. |