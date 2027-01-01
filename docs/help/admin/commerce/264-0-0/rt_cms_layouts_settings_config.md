---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cfb10c8cee4a9cf019b7b7828d8b34bf18264eb8b98b11e0d82523d371cd583
title: Set Up an App Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_settings_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_settings_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b84da68be08553ad190d30753a144a287cad0137dd4c502f844bb696b968079e
description: Segmenting Point of Sale app configurations by app version ensures that newer versions can use advanced features unsupported by older versions. This approach allows for seamless updates and enhanced functionality, improving user experience and operational efficiency.
products:
  - Commerce
release: "264"
---
# Set Up an App Configuration

Segmenting Point of Sale app configurations by app version ensures that newer versions can use advanced features unsupported by older versions. This approach allows for seamless updates and enhanced functionality, improving user experience and operational efficiency.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note If your app has a layout segmentation or an app config segmentation this may not work properly. Test thoroughly.

1. In CMS, create an app configuration for the new version of the app and assign it an app config token.
2. On the new app config, on the overflow menu click Configure App Version Segmentation. ![The Configure App Version Segmentation option on the overflow menu of a new app config.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_settings_config_overflow_menu.png)
3. Set the new iOS on the newly configured app config. Any user with this app version or higher will receive this app config.
4. Go to the default app config and set the All Platforms segment. Any user that has a lower app version will receive this app config.

If you encounter issues with your App Version Segmentation check:

- App version segmentation is not supported for POS apps.
- You must have at least one app config defined with a platform of "ALL".
- You can't save if you have multiple platform and app version combinations defined.