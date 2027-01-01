---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9920a6c869ca5a59e7fb41c0ed0094a40d4a56fde5b4ab0d691f1e0af6d769f
title: Set Up Promotions for Multisite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_set_up_promotions_for_multisite.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_set_up_promotions_for_multisite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78d0c95494e97923697744a02e61e91edffce11355b6f11fdeefec2b9e872613
description: Promotions in multisite boost revenue by offering discounts throughout the customer journey, from product discovery to checkout. These significantly increase product sales, business revenue, and simplify how you manage offers, discounts, and pricing.
products:
  - Energy and Utilities
release: "264"
---
# Set Up Promotions for Multisite

Promotions in multisite boost revenue by offering discounts throughout the customer journey, from product discovery to checkout. These significantly increase product sales, business revenue, and simplify how you manage offers, discounts, and pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Energy &amp; Utilities Advanced and Global Promotions Management Basic Add-On</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58642e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58642e72 ">To create a rule library:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58642e72 ">Context Service Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58642e72 ">To update pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58642e72 ">Salesforce Pricing Design Time User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58642e72 ">To modify product configurator flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58642e72 ">Product Configurator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58642e72 ">To customize context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58642e72 ">Context Service Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58642e72 ">To turn on promotions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58642e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. [Create a Promotions Rule Library for Multisite](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_create_rule_library.htm&language=en_US&type=5).
2. [Configure Your Pricing Procedure for Promotions for Multisite](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_customize_pricing_procedure.htm&language=en_US&type=5).
3. [Modify Configurator Flows to Show Promotions for Multisite](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_modify_configurator_flows.htm&language=en_US&type=5).
4. To configure promotions for specific sales channels.
    1. [Create a Custom Field in the Account object to Store Channels](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_set_up_channels.htm&language=en_US&type=5).
    2. [Map the Custom Field in Sales Transaction Context Definition to view promotions on Sales Transaction Line Editor and Configurator](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_set_up_channels.htm&language=en_US&type=5).
    3. [Map the Custom Field in Product Discovery Context Definition to view promotions in the Browse Catalog window](https://help.salesforce.com/s/articleView?id=ind.energy_map_the_custom_field_in_product_discovery_context_definition.htm&release=264.0.0&type=5 "Sales reps can select the channels customers must use to qualify for a promotion. You can also select multiple channels for the promotion. To show promotions based on channels on the Browse Catalogs page, map the custom field to your product discovery context definition.").
    4. [Enable Channels](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_set_up_channels.htm&language=en_US&type=5).
5. [Show Promotions Based on Transaction Currency](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_transaction_currency.htm&language=en_US&type=5).
6. [Turn on Promotions for Multisite](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_turn_on.htm&language=en_US&type=5).

#### See Also

- [Design Promotions for Multisite](https://help.salesforce.com/s/articleView?id=ind.energy_design_promotions_for_multisite.htm&language=en_US)
- [Manage Promotions in Multisite](https://help.salesforce.com/s/articleView?id=ind.energy_manage_promotions_in_multisite.htm&language=en_US)