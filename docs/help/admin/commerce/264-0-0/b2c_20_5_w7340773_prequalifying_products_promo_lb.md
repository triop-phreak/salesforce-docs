---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e06bc5f4469744fb14c5549751e310d398df4b4a5f0ba9bee4b2cdb0a5e214d
title: Control Product Qualification with New System Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_5_w7340773_prequalifying_products_promo_lb.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_5_w7340773_prequalifying_products_promo_lb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75f3770d9dd220abf6f9a7f726aad1859233832bb36bedca206f6c97379dce65
description: Control which products can qualify for your promotions. With this option you can prevent a product that already qualified for a higher-ranking promotion from qualifying for your current promotion. This attribute affects class-exclusive promotions only.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Control Product Qualification with New System Attribute

Control which products can qualify for your promotions. With this option you can prevent a product that already qualified for a higher-ranking promotion from qualifying for your current promotion. This attribute affects class-exclusive promotions only.

How: You can set this option in Business Manager or through promotion import. Add <prevent-requlaifying-flag> tag in respective promotion.xml file.