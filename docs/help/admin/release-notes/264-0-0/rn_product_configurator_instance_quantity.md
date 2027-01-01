---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf697bbc63e8956b44550122a17e3a00649e98f87cd891b3220ef5aadfe352ba
title: Enforce Per-Bundle Product Requirements Regardless of Order Size
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_product_configurator_instance_quantity.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_configurator_instance_quantity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89316f35fd026f708d43af2d7ad4582dab670eb7ba472a1eda627d93851ba35e
description: Write constraint rules that validate child product quantities per bundle instance. Previously, when a customer ordered multiple bundles, the constraint engine validated against the total end quantity of child products across all bundles. When you turn on Instance Quantity in Revenue Settings, the engine validates against the per-bundle quantity, so rules that enforce per-bundle quantities succeed.
products:
  - Cross Cloud
release: "264"
---
# Enforce Per-Bundle Product Requirements Regardless of Order Size

Write constraint rules that validate child product quantities per bundle instance. Previously, when a customer ordered multiple bundles, the constraint engine validated against the total end quantity of child products across all bundles. When you turn on Instance Quantity in Revenue Settings, the engine validates against the per-bundle quantity, so rules that enforce per-bundle quantities succeed.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

#### See Also

- [_Salesforce Help_: Calculate End Quantity and Instance Quantity in Bundled Products](https://help.salesforce.com/s/articleView?id=ind.product_configurator_bundled_products_instance_quantity.htm&type=5&language=en_US)
- [_Revenue Management Developer Guide_: Proxy Variables with Constraints on Types and Relationships](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/cml_using_proxy_variables_constraints.htm)