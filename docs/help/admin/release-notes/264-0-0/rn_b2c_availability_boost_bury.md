---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b48e88326e774c230ccdda82be462937983696cc121db57aa3a2e7fb2b7b5f6d
title: Bury Out-of-Stock Products with Availability-Based Boost and Bury Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_availability_boost_bury.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_availability_boost_bury.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78d624add38b1cec497b4bcef7bb6cddb7242c82a01500d9eeb5d1822ecae698
description: "Create boost and bury rules that target availability attributes: ATS, Availability, Orderable, SKU Coverage, and Time to Out of Stock. Rules move out-of-stock and low-stock products down in search results and move well-stocked products up, so shoppers see products they can buy. A variation master counts as orderable when at least one of its variants is orderable."
products:
  - Cross Cloud
release: "264"
---
# Bury Out-of-Stock Products with Availability-Based Boost and Bury Rules

Create boost and bury rules that target availability attributes: ATS, Availability, Orderable, SKU Coverage, and Time to Out of Stock. Rules move out-of-stock and low-stock products down in search results and move well-stocked products up, so shoppers see products they can buy. A variation master counts as orderable when at least one of its variants is orderable.

**Where:** This change applies to B2C Commerce.

**How:** Turn on the **Enable Boost and Bury for Search** and **Enable Availability for Boost and Bury** feature switches. Then, in Business Manager, click **App Launcher**, and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Visual Merchandising**. Click **Preferences**, click the **Rule Attributes** tab, click **Add Attribute**, select the availability attributes that you want to target, and save your changes. Then rebuild the Availability index. Rules can use the attributes only after you rebuild it.

To create a rule, click **New Rule**, enter a name, and set the target criteria with an availability attribute. Select **Boost** or **Bury**, set a factor from 1 through 100, and then click **Apply**. For details, see the Help topics "Prepare Attributes for Boost and Bury Rules" and "Create a Boost or Bury Rule."

To manage availability attributes and rules in bulk, use **Merchant Tools** | **Site** | **Search** | **Import & Export**. In your import file, define each availability attribute as a boostable attribute with the `ProductAvailability` object type.