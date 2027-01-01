---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 828c3e4b4b7185b5324537dc285b5ba195025f0bd4f40215db2fdb7dbd38f4a5
title: Rules of Precedence for the Traditional Method for App Config Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_segments_trad_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_segments_trad_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4acf45a8c5af2ff09ca05a45d5afa13475fcad222dfb8681da64c15a1e4957b0
description: When loading app configs on the POS app, the system prioritizes configurations assigned directly to associates, followed by role-specific configurations, and finally the app's default settings. This ensures that associates always use the most appropriate configuration, enhancing efficiency and accuracy in store operations.
products:
  - Commerce
release: "264"
---
# Rules of Precedence for the Traditional Method for App Config Segmentation

When loading app configs on the POS app, the system prioritizes configurations assigned directly to associates, followed by role-specific configurations, and finally the app's default settings. This ensures that associates always use the most appropriate configuration, enhancing efficiency and accuracy in store operations.

The traditional approach follows a specific order of precedence when loading app configs on the POS app, with #1 holding the highest priority:

1. If an associate has an App Config assigned to them, the POS app will load that configuration. This assignment can be configured in **Store Management** | **Associate Management** | **Associates** | **Create/Edit** | **App Configuration**.
2. If an associate is assigned a role (**Store Management** | **Associate Management** | **Associates** | **Create/Edit** | **Associate Roles**), and that role has an App Config assigned to it, the POS app will use the role-specific configuration. This assignment can be configured in **Store Management** | **Associate Management** | **Associate Roles**.
3. If neither of the above configurations is set, the POS app will default to loading the configuration designated as the app's default.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Note: The use of tokens can have different precedence depending on the app environment.