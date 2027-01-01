---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ddf364949e042998ff6909eafa8e87d67f93131a041b77d4c803c4c4f8c2a5a
title: Control Manual Overrides on Dynamic Product Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tpm_dynamic_product_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_dynamic_product_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7b1bb85258e5a21682899dd9fa807f652d35b550874f51801b03ab2baa9953a
description: You can now hide the include and exclude options on dynamic product filters so that your users can't remove matched products or manually re-add excluded products. When the product definition policy includes Dynamic, setting Dynamic Product Filter Controls controls to Disabled removes the checkboxes from the filter. By default or when set to Enabled, the checkboxes remain visible.
products:
  - Cross Cloud
release: "264"
---
# Control Manual Overrides on Dynamic Product Filters

You can now hide the include and exclude options on dynamic product filters so that your users can't remove matched products or manually re-add excluded products. When the product definition policy includes Dynamic, setting Dynamic Product Filter Controls controls to Disabled removes the checkboxes from the filter. By default or when set to Enabled, the checkboxes remain visible.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited, and Agentforce 1 editions with Consumer Goods Cloud Trade Promotion Management.

**How:** On a promotion template, in **Product Settings**, set **Dynamic Product Filter Controls** to Disabled. On a sales organization, in **Trade Calendar Settings**, set **Dynamic Product Filter Controls** to Disabled.

#### See Also

- [Manage Your Products](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_manage_your_products.htm&type=5&language=en_US)
- [Trade Calendar and Account Plan Views](https://help.salesforce.com/s/articleView?id=ind.trade_cal_acct_plan_views.htm&type=5&language=en_US)