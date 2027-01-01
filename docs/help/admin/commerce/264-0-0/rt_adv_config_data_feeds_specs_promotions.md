---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9876bb64154d6bd0e674dd7e0eb9ba3179bc099035776eaab91a1c095a17662
title: Promotions Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_specs_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 043ec0dfab6dd2484737c111fce489f9f433a9a1329a9b69ef1182e97c02027b
description: The Point of Sale product promotion details can be derived from the product feed itself. Providing a separate promotion feed allows you to send multiple promotion call outs for a product.
products:
  - Commerce
release: "264"
---
# Promotions Feed

The Point of Sale product promotion details can be derived from the product feed itself. Providing a separate promotion feed allows you to send multiple promotion call outs for a product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note This feed only enables promotion call-out messages. Product pricing or discounts are not calculated based on this feed.

## Format

The feed format is XML (Standard Demandware Export).

## Frequency

After every full product feed import.

## Content

- promotion title (e.g. “Buy one get second 50% off”)
- promotion effective date (the start date/end date of the promotion (e.g. “2016­03­01T13:00­0800/2016­03­05T13:00­0800”)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note

- All feed files can be sent in the original or compressed form.
- Compression support methods are .gz and .zip files. All feed content supports UTF-8 encoding.