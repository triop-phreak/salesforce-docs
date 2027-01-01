---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd45f8d687f0dec180bcfbd8ff601abf6136fd03024cdcaefcaafa831efd3c6e
title: Set Up Multiple Search Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_setup_search_configs.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_setup_search_configs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45560647d1737d8e4313cfb42bbcf712bc0c8e81c6d9f09141a18ebb56a4a0e6
description: Create multiple search configurations in Point of Sale CMS to improve the user search experience.
products:
  - Commerce
release: "264"
---
# Set Up Multiple Search Configurations

Create multiple search configurations in Point of Sale CMS to improve the user search experience.

Prerequisites:

- - Modern Point Of Sale (POS) App Build: 5.7.0 or later.
    - Platform Support: iPhone and iPad

## Create Multiple Search Configurations

Go to **Products > Search Config** and create two [search configurations](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_product_search_settings.htm&release=264.0.0&type=5 "Configure the product search function in the Point of Sale CMS to define the data fields used to match query text in search requests."):

1. **Default**: filters out online items only
2. **OOS**: filters Out of Stock (OSS) items

If configuring Backend Filters, put "" around brands that have a space in them. For example, if the brand is "This Brand", the Backend Filter resembles ""This Brand"".

## Set Multiple Search Configurations

Use these search configurations in a couple of places on Point of Sale CMS.

1. **Deep Link**: On any deep link where product search is used, on the second tab you have an option to select a Search Configuration. On a deeplink, to view OOS items, select the OOS Search Configuration.
2. **Alternate Search Config After Any Filter is Applied**: This is used for filtering out-of-stock products to be shown in the filtered results. After a user searches for an item, results are displayed based on the Default Search Configuration. However, if you want a different behavior when you apply filters, you can select a different search configuration under Search Layout settings.

After configuring the Search Configurations, open the POS app and ‌select the deep links that were set up.