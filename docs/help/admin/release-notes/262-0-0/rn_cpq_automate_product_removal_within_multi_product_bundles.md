---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcf3aa4ef143f203e1e0299a0497f4f827586acde69bfe783c89d637ffeb64af
title: Automate Product Removal Within Multi-Product Bundles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cpq_automate_product_removal_within_multi_product_bundles.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_automate_product_removal_within_multi_product_bundles.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96a3655dc44202f09edea4af31950373791c94170c446dcc4ff666bef602345c
description: Keep your quotes and orders accurate by automatically deleting dependent products only within their specific bundle context. Sales reps can update an item with the new rule, which identifies the unique line item to remove, rather than clearing similar products from the cart. This update eliminates configuration inconsistencies and reduces the need for complex custom logic.
products:
  - Cross Cloud
release: "262"
---
# Automate Product Removal Within Multi-Product Bundles

Keep your quotes and orders accurate by automatically deleting dependent products only within their specific bundle context. Sales reps can update an item with the new rule, which identifies the unique line item to remove, rather than clearing similar products from the cart. This update eliminates configuration inconsistencies and reduces the need for complex custom logic.

**Where:** This change applies to Classic and Lightning Experience in all editions with the Communications, Media, and Energy & Utilities managed package.

**Who:** This change is available to administrators and developers with the Industries CPQ license and the Communications, Media, and Energy & Utilities managed package.

**How:** Configure an Auto-Remove Product Relationship rule and set the Context field to Bundle.