---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37a4d7f08b8655cebe4ba4e74e20bcd8cc76279c3e43e44e2f7b9eea52e39988
title: How B2C Commerce Assigns Page URLs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_how_digital_assigns_page_urls.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_how_digital_assigns_page_urls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e8fd4352acfba3120b5f7f3e8e992681731792834d5b7895ac6191fa9afdb78
description: B2C Commerce provides several layers of inheritance URL attribute values that you can set through page-specific values, category values, or default values.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# How B2C Commerce Assigns Page URLs

B2C Commerce provides several layers of inheritance URL attribute values that you can set through page-specific values, category values, or default values.

Select **Enable Override with 'pageURL' Attribute (if set)** on the Catalog URLs or Content URLs tab. When selected, a page-specific Page URL value takes precedence over the generated URL rule.

## Product URLs

The order of precedence for a product item URL is:

1. The product's Page URL attribute. This is referred to elsewhere as the page-specific URL.
2. Then the classification category's Page URL attribute.
3. Then the primary category's Page URL attribute.
4. If there are no values supplied for the product's primary or classification category Page URL attribute, the settings configured in the URL Rules Catalog URLs tab are used. For more information about global default URLs, see [Configuring SEO URLs.](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_seo_urls.htm&release=264.0.0&type=5 "Optimizing site URLs for search engines improves user experience, rankings, linking functionality, and greatly increases site traffic.")

## Content URLs

The order of precedence for a content item is

1. The content item's Page URL attribute. This is referred to elsewhere as the page-specific URL.
2. The default settings configured in the URL Rules Content URLs tab are used. For more information about global default URLs, see [Configuring SEO URLs.](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_seo_urls.htm&release=264.0.0&type=5 "Optimizing site URLs for search engines improves user experience, rankings, linking functionality, and greatly increases site traffic.")