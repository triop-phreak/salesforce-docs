---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d50d56f9b06ff5a6030cb03a815c008c892e1d6c60f0122baadb5b4b4c7267b
title: Configure Page Designer Fingerprint Caching with TTL Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_10_fingerprint_caching.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_fingerprint_caching.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f4c37e3c3d6255768cfa15dd3601be8faeaf345482d5224d11294c9348d9f9a
description: Configure how long Page Designer fingerprints are cached by setting the Time to Live (TTL) value. This enhancement enables fingerprint caching for pages and components with schedule-based and locale targeting visibility rules. A Page Designer fingerprint identifies which version of a page to display based on its visibility rules and targeting configuration.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Page Designer Fingerprint Caching with TTL Control

Configure how long Page Designer fingerprints are cached by setting the Time to Live (TTL) value. This enhancement enables fingerprint caching for pages and components with schedule-based and locale targeting visibility rules. A Page Designer fingerprint identifies which version of a page to display based on its visibility rules and targeting configuration.

Page Designer fingerprint caching behavior varies based on the type of visibility rules configured on pages and components:

- **Pages without visibility rules:** Fingerprints are cached for the full TTL duration without modification.
- **Pages with schedule-based or locale targeting visibility rules:** Fingerprint caching time is shortened if schedules or locales indicate an earlier content update.
- **Pages with campaign qualifiers or customer groups:** Fingerprints are not cached.

Caching performance can be tracked in Reports & Dashboards. To implement tracking and control what data appears in Reports & Dashboards, developers can use the following controllers :

- `__SYSTEM__Page-Include` (relevant for DWScript based implementations)
- `__SYSTEM__ShopperExperience-GetPagesIdV1` (relevant for SCAPI based implementations)
- `__SYSTEM__ShopperExperience-GetPagesV1` (relevant for SCAPI based implementations)

**Where:** This feature applies to B2C Commerce.

**How:** In Business Manager, click App Launcher, and then select **Administration** | **Sites** | **Manage Sites** | **Site** | **Cache**. Select **Enable Page Caching** and specify a **Time to Live (TTL) of Page Designer Fingerprint** setting. The default setting is 24 hours (86,400 seconds), but you can change this value.

#### See Also

- [Page Designer Caching](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-dev-for-page-designer.html#page-designer-caching)