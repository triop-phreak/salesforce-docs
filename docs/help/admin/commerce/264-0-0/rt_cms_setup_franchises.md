---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9590db65ad6d7edcd372d5dc49f33f21479ef2db345dd262ff64274662327f54
title: Enable Franchise Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_setup_franchises.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_setup_franchises.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d5da9045c054686e9384ab75aee64da22c2a1bade4b2fe0861cba5c246c1508
description: Enable Franchise Management in Point of Sale CMS for the Merchant Location Region (MLR).
products:
  - Commerce
release: "264"
---
# Enable Franchise Management

Enable Franchise Management in Point of Sale CMS for the Merchant Location Region (MLR).

1. Log in to the Point of Sale CMS as a corporate admin.
2. Go to **Advanced | Merchant Config** and edit the configuration.
3. Go to the **General Settings** tab and turn on **Enable Franchise Management**.
4. Save your changes.

![Screenshot showing Enable Franchise Management toggle in Merchant Config](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_franchise_enablemlr.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Enabling this setting activates the franchise concept across the entire MLR. Franchise ID becomes a mandatory field in store feeds and APIs.

#### See Also

- [_Salesforce Help:_ Manage Franchises in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_manage_franchises.htm&release=264.0.0&type=5 "Franchise management in Point of Sale enables centralized oversight of corporate-owned and franchise stores while granting franchise operators controlled access to their specific locations.")