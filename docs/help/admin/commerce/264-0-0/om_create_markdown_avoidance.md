---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37b829a7cbe1d567763ded336ff0131f1f7763d64ff1701a4be2871d1dfd0aa7
title: Create a Markdown Avoidance Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_create_markdown_avoidance.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_create_markdown_avoidance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60a3155596fe61ccf1f3e399a1832b04cbdc3cd20817573987b9093c0c55df49
description: A markdown avoidance reduces the risk of products selling at a discounted price by shipping products from locations at risk of future discounts. To implement a markdown avoidance, create a markdown avoidance rule in the Markdown Avoidance tab, sync it, and then add it to a rule group.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Create a Markdown Avoidance Rule

A markdown avoidance reduces the risk of products selling at a discounted price by shipping products from locations at risk of future discounts. To implement a markdown avoidance, create a markdown avoidance rule in the Markdown Avoidance tab, sync it, and then add it to a rule group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before beginning this task, make sure the [Order Fulfillment Setup section](https://help.salesforce.com/s/articleView?id=commerce.om_enable_order_management_setup.htm&release=264.0.0&type=5 "The Order Fulfillment Setup section is the landing page for all components of Commerce Delivery Service (CDS).") is enabled.

1. In the Markdown Avoidance tab of Order Fulfillment Setup, click **New**.
2. Enter a name, external reference, and description.
3. Set a start and end date, which determines how long the rule prioritizes the at-risk locations.
4. Score your rule. The score is assigned to locations that fit the rule’s conditions. Locations with higher scores are prioritized during routing.
5. Click **Next**.
6. Select whether the rule applies to specific products or all products in the specified locations.
7. If you selected **Specific Products or Categories**, select the products or categories.
8. Click **Next**.
9. Add locations that are at risk of a price markdown.
10. Click **Save**.
11. Sync your markdown avoidance.

After you’ve created your markdown avoidance, [add it to a rule group](https://help.salesforce.com/s/articleView?id=commerce.om_new_rule_group.htm&release=264.0.0&type=5 "Control Order Management routing by creating and publishing groups of templated or custom rules.") and assign it a weight. The rule group calculates each rule’s weight with the location scores to select the best locations for fulfillment.

#### See Also

- [Routing via Rules](https://help.salesforce.com/s/articleView?id=commerce.om_routing_rules_overview.htm&release=264.0.0&type=5 "Use rule groups to modify routing logic directly in the Order Management UI instead of using code or Salesforce Flow.")
- [Customize Routing Logic with Rule Groups](https://help.salesforce.com/s/articleView?id=commerce.om_new_rule_group.htm&release=264.0.0&type=5 "Control Order Management routing by creating and publishing groups of templated or custom rules.")