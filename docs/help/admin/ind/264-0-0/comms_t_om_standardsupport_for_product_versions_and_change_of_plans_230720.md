---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca84095e83812c2696ee486ab32733ba82981b9d274fbd742cbf2b4a019afc4d
title: "OM Standard: Support for Product Versions and Change of Plans"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_standardsupport_for_product_versions_and_change_of_plans_230720.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardsupport_for_product_versions_and_change_of_plans_230720.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da832137c23dd38f9e3f120899bc2fc74a3a399510aa646f5e6a45a8cd9035ef
description: Industries Order Management supports change of plans orders, and allows complete orchestration and decomposition of them.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Standard: Support for Product Versions and Change of Plans

Industries Order Management supports change of plans orders, and allows complete orchestration and decomposition of them.

- For information about change of plans in CPQ, see [Change of Plans in Industries CPQ and Product Catalog](https://help.salesforce.com/s/articleview?id=ind.comms_change_of_plans_in_industries_cpq_and_product_catalog.htm)
- For information about how Order Management works with CPQ change of plans, see: [Order Management and Change of Plan](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_and_change_of_plan_230740.htm&release=264.0.0&type=5 "The CPQ Change of Plan feature lets customers change or migrate their services and plans after the initial purchase. Order Management supports this feature. These examples show how a change of plan works, including how fulfillment request lines (FRLs) get the Modify action when offers are bundled or unbundled.")
- For information about product versions, see [Create New Versions of Products](https://help.salesforce.com/s/articleview?id=ind.comms_create_new_versions_of_products.htm)

When an order with a new version of a product, or a change of plan comes through, Order Management applies the following actions to the resulting fulfillment request lines:

- If there's no change to an attribute: the action is No change, and the subaction is Reassign.
- If there's a change to an attribute: the action is Modify, and the subaction is Reassign.

- **[Order Management and Change of Plan](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_and_change_of_plan_230740.htm&release=264.0.0&type=5)**  
    The CPQ Change of Plan feature lets customers change or migrate their services and plans after the initial purchase. Order Management supports this feature. These examples show how a change of plan works, including how fulfillment request lines (FRLs) get the Modify action when offers are bundled or unbundled.