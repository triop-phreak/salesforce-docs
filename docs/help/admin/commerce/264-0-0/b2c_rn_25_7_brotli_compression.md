---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa2d237f70cbefbe7fbd9edfff2259c417c652e26a8ab41e1d240b225bd23ff4
title: Configure Brotli Compression Speed in Business Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_7_brotli_compression.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_7_brotli_compression.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d74c5c1a9dbbaedb462cb86747b9d49fb6e6610007eaa58c1e4235cedc58bc84
description: Business Manager now offers Brotli Compression speed settings, which simplifies managing and optimizing static web assets. This update ensures smaller payloads and faster delivery times, enhancing the overall user experience.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Brotli Compression Speed in Business Manager

Business Manager now offers Brotli Compression speed settings, which simplifies managing and optimizing static web assets. This update ensures smaller payloads and faster delivery times, enhancing the overall user experience.

**Why:** This update simplifies configuring Brotli Compression, which can significantly improve your web assets' performance. By providing a user-friendly interface, it reduces the need for technical expertise and streamlines the setup process.

**How:** In Business Manager, select the **Apps Switcher** | **Administration** | **Site** | **Embedded CDN Settings** | **Settings**. Select the Speed tab and check Brotli. To make sure Brotli is used, include the "br" option in the HTTP Request Header "Accept-Encoding." If Brotli is disabled, the eCDN defaults to auto compression selection from the CDN provider. For a gzip response, set the request header to "gzip." Including all options in the request header (gzip, br, zstd) prioritizes Brotli.

![Brotli compression selection.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/25_7/b2c_25_7_rn_brotli_compression.png)

#### See Also

- [Configure a Zone for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_a_zone.htm&type=5&language=en_US)
- [Enhance Site Speed](https://help.salesforce.com/s/articleView?id=cc.b2c_enhance_site_speedxml.htm&type=5&language=en_US)