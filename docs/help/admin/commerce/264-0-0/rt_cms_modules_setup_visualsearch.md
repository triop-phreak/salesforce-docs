---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d4ccb4c2bf3c0a10d4b4651f2085d6b5c775c74231f8bb3b74681d4bead94cc
title: Set Up Visual Search on the Point of Sale App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_setup_visualsearch.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_setup_visualsearch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fec88625fd3b1e9b5d1bbcf4682a0c49f57972d64b55cb53ecde994b61edbf3
description: Find products by capturing a photo with the POS device camera. Visual search works alongside text and barcode search.
products:
  - Commerce
release: "264"
---
# Set Up Visual Search on the Point of Sale App

Find products by capturing a photo with the POS device camera. Visual search works alongside text and barcode search.

- Modern POS App Build: 12.1.1 and later
- Platform Support: iPad, iPhone
- Offline Support: No

1. Configure the Visual Search SPIs.
    1. In CMS, go to **Integrations | Custom Connectors**.
    2. Configure the Visual Search and Visual Search Upload SPIs. To learn how to configure SPIs, refer to [Point of Sale for Developers](https://developer.salesforce.com/docs/commerce/retail-cloud/overview).
2. Configure how to access visual search on the POS app. You can use one or both of the following methods.
    1. To open visual search from a layout button, tab, or other entry point, edit a layout and configure the Visual Search deep link.
    2. To show a camera icon in the search bar, edit an app configuration, and go to **Modules | Search**. Turn on Enable Visual Search (1).
3. (Optional) Set Visual Search Max Image Size (MB) to control the maximum file size for captured images (2). The default is 2 MB. Increase this value if you need high-resolution images for detailed products like jewelry or fabric patterns. Decrease the value to limit storage usage. ![A screen displays search module options in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_visualconfigs.png)