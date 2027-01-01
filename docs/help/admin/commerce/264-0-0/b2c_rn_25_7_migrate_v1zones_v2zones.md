---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ab7eaff003eb5874f31d40affb8ba79480c04df7f856a99a5326653cb142d46
title: Migrate V1 Zones to V2 Zone Configurations for Enhanced Security and Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_7_migrate_v1zones_v2zones.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_7_migrate_v1zones_v2zones.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f77ce38ce60c63cce3d78f6bfeb62f84b4bcb5fbfaee3c50f9359b42f0ca066
description: Salesforce B2C Commerce now supports migrating deprecated proxy V1 zones to current V2 zone configurations in Business Manager. This update provides better security and performance, especially for ghost routing and traffic splitting scenarios.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Migrate V1 Zones to V2 Zone Configurations for Enhanced Security and Performance

Salesforce B2C Commerce now supports migrating deprecated proxy V1 zones to current V2 zone configurations in Business Manager. This update provides better security and performance, especially for ghost routing and traffic splitting scenarios.

**Why:** To avoid potential security vulnerabilities and performance issues, you must migrate to the V2 configuration. This ensures that you properly manage your custom hostnames and efficiently route traffic, enhancing the overall reliability of your setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note The deadline to migrate deprecated proxy V1 zones to current V2 zone configurations is February 1, 2026.

**How:** In Business Manager, select the **Apps Switcher** | **Administration** | **Site** | **Embedded CDN Settings** | **Settings**. initiate the migration process and follow the prompts to migrate from Proxy V1 to V2. Refer to the Business Manager documentation for detailed instructions.

#### See Also

- [Migrate Deprecated Proxy Zones](https://help.salesforce.com/s/articleView?id=cc.b2c_migrate_deprecated_proxy_zones.htm&type=5&language=en_US)