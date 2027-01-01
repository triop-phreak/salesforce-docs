---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b4fd795a82eb5165e3450964e6d5cf868f0eb43a442373f6bcbe3bc8aef23c2
title: Mapping Advertiser Data to Campaign Data in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_ecomm_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_ecomm_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ce28547a89772a04bb53949772adab79a62614f0945195cb80cb0bae037bea3
description: Campaign data isn’t connected to advertiser data, so you can’t see campaign data with the ecommerce data stream type. Instead, you can manually map your campaign data to either the order level or order item (SKU) level.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Mapping Advertiser Data to Campaign Data in Marketing Cloud Intelligence

Campaign data isn’t connected to advertiser data, so you can’t see campaign data with the ecommerce data stream type. Instead, you can manually map your campaign data to either the order level or order item (SKU) level.

Connecting the campaign at the order level connects all product purchases generated from a specific campaign. You can also see which campaigns generated sales for products that weren’t advertised.

Connecting the campaign at the SKU level connects each individual product purchase with the campaign, for campaigns that were product-specific.

Connecting the advertising data together with ecommerce data allows calculation of ROAS (Return on Advertising Spend) per product.

To manually map your campaign data:

- Map Campaign Name or Campaign Key to the Order Key or Order Item Key.
- Create a pattern or classification rule to harmonize the name of the campaigns to the names of the products, or the product categories that the campaigns are running on.

If you have a campaign for specific products, use naming conventions to extract the product name.