---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd6d91fc9395d9a5a6b5fa1f5880721758437c955673e13ccedfa6a1850bdca5
title: Enable the Enhanced Method for App Config Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_segments_enhcd_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_segments_enhcd_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 454011a5ff11d369c2a59ba079d1d93b40b841fa61bf1bd46b5fd1eff91b2c33
description: Enable Point of Sale App Config Segmentation to customize app configurations for different user groups, enhancing personalization and control. By toggling specific settings in the CMS, you can disable role-level or associate-level defaults and enable layout groups, ensuring a more tailored user experience.
products:
  - Commerce
release: "264"
---
# Enable the Enhanced Method for App Config Segmentation

Enable Point of Sale App Config Segmentation to customize app configurations for different user groups, enhancing personalization and control. By toggling specific settings in the CMS, you can disable role-level or associate-level defaults and enable layout groups, ensuring a more tailored user experience.

1. In CMS, go to **Store Management** | **Store Settings** | **System**.
2. Expand Rollout.
3. Toggle on **Use App Config Segments** (useAppConfigSegments).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)
    
    Important Enabling this flag will disable selection of a role-level or associate-level default app config.
4. Go to **Store Management** | **Store Settings** | **Personalization**.
5. Expand Advanced.
6. Toggle on **Enable Layout Groups** (layout.groups.enabled).