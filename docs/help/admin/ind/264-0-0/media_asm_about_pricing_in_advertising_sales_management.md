---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e331dd3895cc76eeb480f79ff8433ec64adac6a01d756f5a2dcd85fa9f4273e2
title: Pricing in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_about_pricing_in_advertising_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_about_pricing_in_advertising_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9f8bbf0c449b55c7f390615856a150cbd4a8706aab0cdc4b05bb8dcf906b570
description: Salesforce Enterprise Product Catalog (EPC) offers some out-of-the-box pricing plans to support pricing calculations. Advertising Sales Management leverages the Salesforce EPC Default Pricing Plan, and uses a combination of attribute-based and model-based pricing to calculate the price of media placements.
products:
  - Media
release: "264"
---
# Pricing in Advertising Sales Management

Salesforce Enterprise Product Catalog (EPC) offers some out-of-the-box pricing plans to support pricing calculations. Advertising Sales Management leverages the Salesforce EPC Default Pricing Plan, and uses a combination of attribute-based and model-based pricing to calculate the price of media placements.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

A pricing plan combines a series of pricing flows and performs calculations in a defined sequence. In your Advertising Sales Management org, the EPC Default Pricing Plan includes steps that are specific to Advertising Sales Management. To view the steps included in the pricing plan, use **Vlocity Pricing Designer**. Steps with the DefaultPricingPlanImplementation interface implementation are EPC steps, whereas steps with the DefaultAdSalesPricingPlanImplementation interface implementation are specific to Media Cloud. Based on your business needs, you can activate or deactivate steps from the pricing plan. For the list of EPC steps, see [Default Pricing Plan in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_default_pricing_plan_in_epc.htm&language=en_US). Here are the steps specific to Advertising Sales Management.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92235e69">Sequence</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92235e72">Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92235e75">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92235e78">Parameters</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d92235e69 ">5</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92235e72 ">AdSalesAttributePricing</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92235e75 ">Runs the Attribute Based pricing.</td>

          <td data-label="Parameters" class="slds-cell-wrap" style="vertical-align:top;" headers="d92235e78 ">
            <p>FieldToProcVariable</p>
            <p>FetchAdCreativeSize</p>
            <p style="margin-bottom:0;">DecisionMatrix</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d92235e69 ">32</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92235e72 ">AdSales Calculate Quantity</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92235e75 ">Calculates the number of units of the placement based on the value of the related field.</td>

          <td data-label="Parameters" class="slds-cell-wrap" style="vertical-align:top;" headers="d92235e78 ">
            <p>MediaTypeToQuantityFieldMap</p>
            <p style="margin-bottom:0;">MediaTypeToUOMMap</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d92235e69 ">33</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92235e72 ">AdSales Copy Base Charges</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92235e75 ">Populates the base one-time charge and base one-time total of the line item on the corresponding fields of the quote line item or order item.</td>

          <td data-label="Parameters" class="slds-cell-wrap" style="vertical-align:top;" headers="d92235e78 ">No parameters accepted.</td>

        </tr>
      </tbody>
    </table>

You can use the default pricing plan as is, edit it, or create a custom pricing plan. For more information, see [Create a Pricing Plan and Pricing Steps in Pricing Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_plan_and_pricing_steps_in_pricing_designer.htm&language=en_US). If you're creating your own pricing plan, make sure that you use equivalent steps for each step in the default pricing plan so that all the functionalities related to pricing work as expected. Missing a step might break the functionality.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note When you activate your pricing plan, first run the EPC jobs that are specified in the [Default Pricing Plan of EPC](https://help.salesforce.com/s/articleView?id=ind.comms_default_pricing_plan_in_epc.htm&language=en_US).

With attribute-based pricing, the price of the placement is calculated based on the attributes configured on the media planning grid. Attribute-based pricing can be set up using either decision matrices or calculation procedures. For example, in the AdSalesPricing out-of-the-box expression set, a conditional group specifies how pricing is calculated (Calculation) for specific values of a placement attribute (Condition).

You can create conditional groups within the expression set to calculate the price of placements according to specific attributes. For example, you can create a conditional group to calculate the pricing for TV ad placements such that if the ad is broadcast on a weekend, the price of the placement is the base price as well as an additional amount. In this case, when you add the TV ad placement to the media planning grid, and you select weekdays to broadcast the ad, then the price of the placement is the base price. However, if you select a weekend to broadcast the ad, then the price of the placement includes the base price and a premium amount.

In the media planning grid, the Pricing Model is an attribute of the placement. The pricing plan also considers the pricing model for the placement. For example, if the pricing model is set to CPM, then the price is calculated for every 1,000 clicks. So, if you have 10,000 requested units and the pricing model set to CPM, then the pricing plan considers only 10 units when calculating the price of the placement. You can extend the media planning grid to include new pricing models by editing the Pricing Model picklist values in **Vlocity Product Designer**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note You must activate the pricing model picklist value on the Vlocity Picklist screen for it to show up in the media planning grid.

If you’re using targeting categories and segments, see [Pricing for Advertising Sales Management Targeting](https://help.salesforce.com/s/articleView?id=ind.media_asm_x_set_up_pricing_for_adsales_targeting.htm&language=en_US).

## See Also

[Pricing Plans in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_pricing_plans_in_epc.htm&language=en_US)

[Attribute-based Pricing](https://help.salesforce.com/s/articleView?id=ind.comms_attribute_based_pricing.htm&language=en_US)

[Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&type=5&language=en_US)

[Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&type=5&language=en_US)

[Attribute-based Pricing Using Pricing Plans](https://help.salesforce.com/s/articleView?id=ind.comms_attribute_based_pricing_using_pricing_plans.htm&language=en_US)

[Pricing for Advertising Sales Management Targeting](https://help.salesforce.com/s/articleView?id=ind.media_asm_x_set_up_pricing_for_adsales_targeting.htm&language=en_US)

- **[Rate Cards and Demographic Codes for TV Ad Placements](https://help.salesforce.com/s/articleView?id=ind.media_asm_about_rate_cards_and_demographic_codes.htm&release=264.0.0&type=5)**  
    The Advertising Sales Management app uses demographic codes to make sure that your TV ad placements reach the correct audience. The demographic code is used in a rate card to calculate the price for your TV ad placements.