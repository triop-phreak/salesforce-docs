---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24f5afc3d1f2f9ed303eb2421855cdc50501ba5ab601815342df39cd6af671a5
title: Conditional Logic Constraint in the Visual Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_visual_builder_conditional_logic_constraint.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_visual_builder_conditional_logic_constraint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9aebc0567a04c476e8fae3c236da1acfbd71d1726206bca5148f3b4034755609
description: The conditional logic constraint defines a constraint in which, if one or more conditions are true, another condition is also true. If you define a conditional constraint,users must adhere to the defined conditions in order to configure products successfully.
products:
  - Revenue Cloud
release: "264"
---
# Conditional Logic Constraint in the Visual Builder

The conditional logic constraint defines a constraint in which, if one or more conditions are true, another condition is also true. If you define a conditional constraint,users must adhere to the defined conditions in order to configure products successfully.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

In the conditional logic constraint window, add one or more expressions to define a condition or conditions that must be true. Then, add an expression to define a condition that is true if the previous condition or conditions are true. For example, use a logical constraint condition to say that, when an order has six or more laptops, the shipping address must be in the United States.

Include an optional message that's shown if the user doesn't meet the required condition and prompts the user to fix the error.