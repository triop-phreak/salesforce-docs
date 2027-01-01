---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45671139ed5ace02f3308cfaabfc494d5e2f28f8d03893a26f869255e56e0f38
title: Set Up Price Waterfall
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_set_up_price_waterfall_salesforce_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_set_up_price_waterfall_salesforce_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb1ac7ffece91e8a708c9c74aede7f04e2348c946ff30c6f8f60569710c9c162
description: To ensure transparency and accuracy in final product price determination, utilize Price Waterfall to understand and verify your pricing calculations at each step. This is particularly valuable when tracking complex pricing structures, including volume discounts and other tiered adjustments.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Price Waterfall

To ensure transparency and accuracy in final product price determination, utilize Price Waterfall to understand and verify your pricing calculations at each step. This is particularly valuable when tracking complex pricing structures, including volume discounts and other tiered adjustments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37598e80">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37598e80 ">To turn on price waterfall and price waterfall persistence:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37598e80 ">Salesforce Pricing Design Time</td>

        </tr>
      </tbody>
    </table>

- **[Configure Price Waterfall](https://help.salesforce.com/s/articleView?id=ind.pricing_enable_price_waterfall.htm&release=264.0.0&type=5)**  
    Understand the reasons behind every step of your pricing process by using Price Waterfall. By configuring waterfall, you get a detailed breakdown of every addition or deduction, giving you clear understanding of your pricing process.
- **[Set Price Waterfall Persistence](https://help.salesforce.com/s/articleView?id=ind.pricing_set_price_waterfall_persistence.htm&release=264.0.0&type=5)**  
    Enhance transparency and auditability in your pricing processes by enabling Price Waterfall Persistence. This feature stores detailed logs of each pricing calculation step, making it easier to understand and manage your pricing strategies.
- **[Understand the Setup Objects Used for Price Waterfall](https://help.salesforce.com/s/articleView?id=ind.pricing_view_setup_objects_price_waterfall.htm&release=264.0.0&type=5)**  
    Price Waterfall uses setup objects to capture logs for how a pricing procedure ran, making it easy for your users to explain and check pricing calculations at each step. For example, pricing analysts can check the number of discounts applied at various tiers while calculating volume discounts.