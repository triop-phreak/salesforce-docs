---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67e69077b134e0a15b24a4ea7b6c5ea1b6a79ab35d977289455a0826f7dafcc2
title: Turn On Promotions in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_turn_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_turn_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d3bc1e83b90c7726260ac8ff4f0621bd18df5a8f3d90373c79d1140cf2cfc1a
description: Turn on promotions so your pricing designers can design promotions and define eligibility rules, and your users can apply promotions on transactions.
products:
  - Revenue Cloud
release: "264"
---
# Turn On Promotions in Revenue Cloud

Turn on promotions so your pricing designers can design promotions and define eligibility rules, and your users can apply promotions on transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d138438e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138438e86 ">To turn on promotions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138438e86 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before turning on promotions:

- [Activate price waterfall for API responses and turn on price waterfall persistence](https://help.salesforce.com/s/articleView?id=ind.pricing_set_up_price_waterfall_salesforce_pricing.htm&type=5&language=en_US).
- [Add the Sales Transaction Line Editor component to quote and order page layouts](https://help.salesforce.com/s/articleView?id=ind.qocal_customize_transaction_line_editor.htm&type=5&language=en_US).

1. In Setup, find and select **Revenue Settings**.
2. Turn on Promotions for Transactions.
3. Select your rule library.
4. If you’re using channel-based promotions, select the promotion context mapping for product discovery.
    1. In Setup, find and select **Product Discovery Settings**.
    2. Select your promotion context mapping.

After you turn on promotions, provide record access to users who view and apply promotions.

- Provide read access to records of these objects. See [Sharing and Record Access Features](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&type=5&language=en_US).
    - Promotion
    - Promotion Execution Evaluation Group
    - Promotion Execution Evaluation Group Item
    - Coupon
- Provide read access to records of the Rule Library object. See [Object Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_object_perms.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

If you turn off Promotions for Transactions, remove the Promotion Execution element from your pricing procedure. See [Configure Your Pricing Procedure for Promotions in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_customize_pricing_procedure.htm&release=264.0.0&type=5 "Add the Promotion Execution element to your default transaction pricing procedure to apply promotion-related discounts during price calculation.").