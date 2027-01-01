---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9db7ec07d9a8ee88ab7ff9de17f2168fe87f2792e341fd756ea6befaa8197c8
title: Set Up Promotions in Subscriber Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_slm_b2b_set_up_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_set_up_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c120576afabf5723063f8a621b9943c5bf05bf54ad1b507512b1391be451bb69
description: Promotions help you acquire new customers, drive product sales, and increase business revenue. Create targeted discounts for diverse customer segments, define eligibility criteria, and control the timing and channels where promotions apply.
products:
  - Media
release: "264"
---
# Set Up Promotions in Subscriber Lifecycle Management

Promotions help you acquire new customers, drive product sales, and increase business revenue. Create targeted discounts for diverse customer segments, define eligibility criteria, and control the timing and channels where promotions apply.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77936e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77936e71 ">To create a rule library:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77936e71 ">Context Service Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77936e71 ">To update pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77936e71 ">Salesforce Pricing Design Time User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77936e71 ">To modify product configurator flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77936e71 ">Product Configurator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77936e71 ">To customize context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77936e71 ">Context Service Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77936e71 ">To turn on promotions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77936e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. [Create a Rule Library for Promotions](https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_create_a_rule_library_for_promotions.htm&release=264.0.0&type=5 "A rule library maps context definition tags to the fields used to define promotions and promotion eligibility criteria. Create a rule library for pricing designers to use when they create promotions.").
2. [Configure Your Pricing Procedure for Promotions](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_customize_pricing_procedure.htm&language=en_US).
    
    Clone the default pricing recipe and set it as the default for the Communication, Media, Energy & Utilities usage subtype. Create the pricing procedure for the Communication, Media, Energy & Utilities usage subtype, and add the Advanced Promotion Execution element as the last functional element.
3. [Modify Configurator Flows to Show Promotions](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_modify_configurator_flows.htm&language=en_US).
4. To configure promotions for specific sales channels.
    1. [Create a Custom Field in the Account object to Store Channels](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_set_up_channels.htm&language=en_US).
    2. [Map the Custom Field in Sales Transaction Context Definition to view promotions on Sales Transaction Line Editor and Configurator](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_set_up_channels.htm&language=en_US).
    3. [Map the Custom Field in Product Discovery Context Definition to view promotions in the Browse Catalog window.](https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_map_the_custom_field_in_product_discovery_context_definition.htm&release=264.0.0&type=5 "Sales reps can select the channels customers use to qualify for a promotion. You can also select multiple channels for the promotion. To show promotions based on channels on the Browse Catalogs page, map the custom field to your product discovery context definition.")
    4. [Enable Channels](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_set_up_channels.htm&language=en_US).
5. [Show Promotions Based on Transaction Currency](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_transaction_currency.htm&language=en_US).
6. [Turn on Promotions](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_turn_on.htm&language=en_US).

- **[Create a Rule Library for Promotions](https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_create_a_rule_library_for_promotions.htm&release=264.0.0&type=5)**  
    A rule library maps context definition tags to the fields used to define promotions and promotion eligibility criteria. Create a rule library for pricing designers to use when they create promotions.
- **[Rule Library Mappings](https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_rule_library_mappings_promotions.htm&release=264.0.0&type=5)**  
    Here's the list of mapping names and the tags in the default ConsumerSalesContext context definition that they map to.
- **[Map the Custom Field in Product Discovery Context Definition](https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_map_the_custom_field_in_product_discovery_context_definition.htm&release=264.0.0&type=5)**  
    Sales reps can select the channels customers use to qualify for a promotion. You can also select multiple channels for the promotion. To show promotions based on channels on the Browse Catalogs page, map the custom field to your product discovery context definition.
- **[Design Promotions in Subscriber Lifecycle Management](https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_design_promotions.htm&release=264.0.0&type=5)**  
    Use Subscriber Lifecycle Management to create promotions that help acquire new subscribers or engage existing ones. Configure promotions for simple products, bundles, or product categories by defining the promotion type, duration, eligibility criteria, and applicable channels. For manual promotions, add coupons to support targeted redemption.