---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a2669df9e2e68faa65c157069c47868d46c6a975fd984483a5594c4f8604ec6
title: Optimize Performance for Complex Carts with Level-Based Pagination for Standard Cart APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cpq_optimize_performance_for_complex_carts_with_level_based_pagination.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_optimize_performance_for_complex_carts_with_level_based_pagination.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32d1abd0ea0977425e2295c60698cd29396a621b65af281a5e8e1ee3b36cb310
description: Provide an improved user experience for your Industries CPQ Cart with large product bundles with deep hierarchies. Achieve reduced loading time and Apex Governor limit by implementing a level-based approach to loading the cart content. You can load the top-level items first, followed by their first-level children.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Optimize Performance for Complex Carts with Level-Based Pagination for Standard Cart APIs

Provide an improved user experience for your Industries CPQ Cart with large product bundles with deep hierarchies. Achieve reduced loading time and Apex Governor limit by implementing a level-based approach to loading the cart content. You can load the top-level items first, followed by their first-level children.

**Where:** This change applies to Classic and Lightning Experience in all editions with Communications, Media, Energy & Utilities managed package.

**Who:** This feature is available to users with the Industries CPQ license and the necessary permissions to configure and use Standard Cart APIs.

**How:** From the CPQ Configuration Setup, enable the **CacheEnabled**, **LevelBasedApproach**, and **LevelBasedPagination** settings. Set the value for **LevelBasedPageSize** setting.