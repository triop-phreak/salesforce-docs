---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1da00604645f7df0d9242150d8bec99b977c89f4fa934796ff11550498b956c
title: Disable Bulk Attribute Updates for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_disable_bulk_attribute_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_disable_bulk_attribute_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56c7a73d50217ddd498b61d0099b9646ed3c988ba73e028bc3211d1c480a991d
description: In an Advertising Sales Management org running the Salesforce Industries Communications, Media, and Energy 242.7 release or later, bulk attribute updates are enabled by default. With this feature, you can update multiple attributes for a single placement at a time.
products:
  - Media
release: "264"
---
# Disable Bulk Attribute Updates for Advertising Sales Management

In an Advertising Sales Management org running the Salesforce Industries Communications, Media, and Energy 242.7 release or later, bulk attribute updates are enabled by default. With this feature, you can update multiple attributes for a single placement at a time.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

If you would like to disable bulk attribute updates, you must create and manually turn off the Attribute Bulk Update custom setting.

1. In your Advertising Sales Management org, go to **Settings** and click **Setup**.
2. In Quick Find, search for and select **Custom Settings**.
3. Click **Media Configuration**.
4. Under Custom Fields, click **New**.
5. Select **Checkbox**, and then click **Next**.
6. For the Field Label, enter Attribute Bulk Update.
7. Select **Unchecked** as the Default Value and click **Next**.
8. Review your changes and click **Save**.