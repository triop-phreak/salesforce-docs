---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63df60a21287bc447e721df1ba2bf285325b810a14365ed89e390cfdc6adac50
title: Auto-Correction is Disabled by Default
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_improve_search_with_auto_correction_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_improve_search_with_auto_correction_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d00936d01a85b0fb497801b5e457b0a94bb579ea642b05569ed881febb7a3b9
description: The default setting for auto-correction for searchable attributes added after the B2C Commerce 24.4 release is now set to No. This change affects searchable attributes added through the Business Manager UI or via import. Existing configurations aren’t affected. Previously, when you added a searchable attribute, the default setting was Yes, which could cause issues in instances when search functions shouldn’t correct values, such as the product SKU, ID, or ISBN. Additionally, the auto-correction dictionary’s size can incrementally increase over time, leading to search noise.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Auto-Correction is Disabled by Default

The default setting for auto-correction for searchable attributes added after the B2C Commerce 24.4 release is now set to No. This change affects searchable attributes added through the Business Manager UI or via import. Existing configurations aren’t affected. Previously, when you added a searchable attribute, the default setting was Yes, which could cause issues in instances when search functions shouldn’t correct values, such as the product SKU, ID, or ISBN. Additionally, the auto-correction dictionary’s size can incrementally increase over time, leading to search noise.

**How:** To change the setting in Business Manager, select **Merchant Tools** | **Search** | **Searchable Attributes**.

![Searchable Attribute Setting](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/24_4/rn_b2c_24_4_searchable_attribute.png)

#### See Also

- [Configure Searchable Attributes (The documentation at this link will be updated when the release notes are published)](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_searchable_attributes.htm&language=en_US)