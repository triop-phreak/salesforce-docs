---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c36137beef6e824c81c47578e0604605b0e12d81642ecf8f3ec42ffe24c7179e
title: Require Rule in the Visual Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_visual_builder_require_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_visual_builder_require_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b5617cc2e9876ac23239c586798f41d81ae615a00ca1a3526c74f50011ead75
description: The require rule automatically adds a specified product to a configuration if certain conditions are true. Use the require rule to make sure that certain products are sold together.
products:
  - Revenue Cloud
release: "264"
---
# Require Rule in the Visual Builder

The require rule automatically adds a specified product to a configuration if certain conditions are true. Use the require rule to make sure that certain products are sold together.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

In the require rule window, add one or more expressions to define conditions. Then, select an item that must be included if those conditions are true. Specify the quantity and default attribute values for the included item as needed. For example, use the require rule to specify that a laptop must always include a blue laptop bag.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If a require rule auto-adds a product that has one or more Product Selling Model Options (PSMOs), set one PSMO on the product to Default. The system uses the default PSMO to determine which pricebook entry to use for the auto-added product. For more information on Product Selling Model Options, see [Manage Product Selling Model in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_selling_model.htm&type=5&language=en_US).