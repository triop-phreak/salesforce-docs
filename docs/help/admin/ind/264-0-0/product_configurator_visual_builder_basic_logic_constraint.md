---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b1df5484d4e3ac1afb655dbf825f6942e31a9f2284454ecded771f7312b88fa
title: Basic Logic Constraint in the Visual Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_visual_builder_basic_logic_constraint.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_visual_builder_basic_logic_constraint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d62316ef16c6ffe4645561d44256ac37648c8a9201948b1f7d4119161ad7236
description: Enforce a specific condition on a product, product bundle, or attribute with the basic logic constraint. Users must adhere to the defined condition to configure the associated product or product bundle successfully.
products:
  - Revenue Cloud
release: "264"
---
# Basic Logic Constraint in the Visual Builder

Enforce a specific condition on a product, product bundle, or attribute with the basic logic constraint. Users must adhere to the defined condition to configure the associated product or product bundle successfully.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

In the basic logic constraint window, add an expression to define a condition for a parameter that must be true. Add more expressions as needed. Include an optional message that's shown if the user doesn't meet the required condition and prompts the user to fix the error.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example For example, create a basic logic constraint that requires a laptop’s Display attribute to equal 1080p Built-in Display. If a user selects another value, Product Configurator shows the message that you defined.