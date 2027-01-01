---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07cb2366fde947d7e89d31b7b5f1b5794aa7e81fb41b2f90ab9e0229fd7e0607
title: Set Up Promotions in Revenue Cloud for Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_promotions_in_revenue_cloud_for_communications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_promotions_in_revenue_cloud_for_communications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfa4f61dc5f5cae36410823a3cb048233f3007333969802cd714399a8882601b
description: Promotions engage customers by offering deals at opportune moments, boost product sales, and increase revenue. Use simple promotions to apply discounts to eligible products and categories, or term-based promotions to run a time-bound discount that holds customers to a commitment period. Add coupon-based promotions to gate a discount behind a redeemable code, and use advanced stackability rules to control which promotions combine on a product.
products:
  - Communications
release: "264"
---
# Set Up Promotions in Revenue Cloud for Communications

Promotions engage customers by offering deals at opportune moments, boost product sales, and increase revenue. Use simple promotions to apply discounts to eligible products and categories, or term-based promotions to run a time-bound discount that holds customers to a commitment period. Add coupon-based promotions to gate a discount behind a redeemable code, and use advanced stackability rules to control which promotions combine on a product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93155e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93155e71 ">To create a rule library:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93155e71 ">Context Service Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93155e71 ">To update pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93155e71 ">Salesforce Pricing Design Time User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93155e71 ">To modify product configurator flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93155e71 ">Product Configurator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93155e71 ">To customize context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93155e71 ">Context Service Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93155e71 ">To turn on promotions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93155e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. [Create a Rule Library for Promotions](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_rule_library_for_promotions.htm&language=en_US).
2. [Configure Your Pricing Procedure for Promotions in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_customize_pricing_procedure.htm&language=en_US).
    
    Clone the default pricing recipe and set it as the default for the Communication, Media, Energy & Utilities usage subtype. Create the pricing procedure for the Communication, Media, Energy & Utilities usage subtype, and add the Advanced Promotion Execution element as the last functional element.
3. [Modify Configurator Flows to Show Promotions in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_modify_configurator_flows.htm&language=en_US).
4. To configure promotions for specific sales channels.
    1. [Create a Custom Field in the Account object to Store Channels](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_set_up_channels.htm&language=en_US).
        
        On the Quote or Order object, create a custom field to store channels. Make sure to use the ConsumerSalesContext context definition.
    2. [Map the Custom Field in Sales Transaction Context Definition to view promotions on Sales Transaction Line Editor and Configurator](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_set_up_channels.htm&language=en_US).
        
        Make sure to use the ConsumerSalesContext context definition.
    3. [Map the Custom Field in Product Discovery Context Definition to view promotions in the Browse Catalog window.](https://help.salesforce.com/s/articleView?id=ind.comms_map_the_custom_field_in_product_discovery_context_definition.htm&release=264.0.0&type=5 "Sales reps can select the channels customers must use to qualify for a promotion. You can also select multiple channels for the promotion. To show promotions based on channels on the Browse Catalogs page, map the custom field to your product discovery context definition.")
    4. [Enable Channels](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_set_up_channels.htm&language=en_US).
        
        On the Quote or Order object, create a custom field to store channels. Make sure to use the ConsumerSalesContext context definition.
5. [Show Promotions Based on Transaction Currency](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_transaction_currency.htm&language=en_US).
6. [Turn on Promotions in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_turn_on.htm&language=en_US).

#### See Also

- [Design Promotions in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=ind.comms_design_promotions_in_revenue_cloud_for_communications.htm&language=en_US)
- [Manage Promotions in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=ind.comms_manage_promotions_in_revenue_cloud_for_communications.htm&language=en_US)