---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db96cd28ac29976f587f6b553d4cb536b8afe937f20ac566496ff1b9ff06c4e8
title: Price Orders and View Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ppp_price_orders_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ppp_price_orders_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7df1d1f353fd90e2915a9c13a9cb864128f1b8d32a54a5dd3a9ac7f93a3023a2
description: Calculate accurate prices for orders in Salesforce and inspect the pricing waterfall to see how each price was determined.
products:
  - Manufacturing
release: "264"
---
# Price Orders and View Results

Calculate accurate prices for orders in Salesforce and inspect the pricing waterfall to see how each price was determined.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions in Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.">required add-ons</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4818e73">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4818e73 ">To price orders</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4818e73 ">Create and Edit Orders AND Use Advanced Pricing</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4818e73 ">To view pricing details and waterfall</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4818e73 ">View Orders AND View Pricing Waterfall</td>

        </tr>
      </tbody>
    </table>

- **[Price an Order with Penny Perfect Pricing](https://help.salesforce.com/s/articleView?id=xcloud.ppp_price_an_order.htm&release=264.0.0&type=5)**  
    Generate accurate order prices in Salesforce while connected to the network.
- **[View the Pricing Waterfall](https://help.salesforce.com/s/articleView?id=xcloud.ppp_view_pricing_waterfall.htm&release=264.0.0&type=5)**  
    Inspect the step-by-step breakdown of which conditions were evaluated, applied, or excluded during price determination, including scale-tier details.