---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95137e7484d195994969e93122204a7a14f52aac9521afa5a124dade9eb8b6b5
title: Product Image Specifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_settings_image_specs_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_settings_image_specs_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20764b18ac4908c7c714467cf771328b5a4b18e863834e22e3b60ab8c74d5741
description: Optimize image specifications for Point of Sale product search and display pages to enhance user experience and ensure visual consistency. Clear guidelines for image size, format, and resolution improve product visibility and customer engagement.
products:
  - Commerce
release: "264"
---
# Product Image Specifications

Optimize image specifications for Point of Sale product search and display pages to enhance user experience and ensure visual consistency. Clear guidelines for image size, format, and resolution improve product visibility and customer engagement.

## Product Search (PLP)

- Uses compressed JPG files with a DPI of 72.
- Max-width of 250 pixels.
- Max size of 40kb.
- All images should have the same height.

## Product Display Page (PDP)

- Uses compressed JPG files with a DPI of 72.
- Max-width and height of 450 pixels.
- All images should have the same height.

## Set Up Offline Images

Configure product-specific images for [offline use](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_store_settings_pos_offline_support.htm&release=264.0.0&type=5 "Continue operating the POS app if the device isn't connected to WiFi or Ethernet, or your internet service is down. Sync the POS app data after you're back online."). If offline images aren't configured, the app falls back to the receipt logo image, which can be set in your app config settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Bundle parent images don't appear offline, even when their child product images do.

1. In CMS, go to **Store Management | Offline Configuration**.
2. Turn on **Enable Product Image in Offline**.
3. Go to **Fields | Field Mappings | Products** and map your image URL field to **offline\_image\_link**.
4. To configure default images, go to **Apps** in CMS and edit an app config. Go to **Modules | POS | Receipt**. Edit the receipt configuration and upload an image under **Logo**.