---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cdfdcc0260a1103d41cfa31850e817ea5176848ad2a40f008c2ad93a9c85ea3
title: Configure Decision Tables and Pricing Procedure for Ad Placement Attribute-Based Discounts (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_pricing_dt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_pricing_dt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e1df7d7ae12429edff946ab1d53a2ca3f5e3fb06e43725947024ee5b8db9c0a
description: Admins can configure decision tables that decide the discounts that are applicable for ad placements in a media plan based on the attributes of the ad placements. The pricing procedure of your ad sales business uses the decision tables to calculate the price of ad placements after considering the applicable discounts. Advertising Sales Management supports discounting based on ad placement attributes such as ad spaces, creative sizes, and targeting values.
products:
  - Media
release: "264"
---
# Configure Decision Tables and Pricing Procedure for Ad Placement Attribute-Based Discounts (Example)

Admins can configure decision tables that decide the discounts that are applicable for ad placements in a media plan based on the attributes of the ad placements. The pricing procedure of your ad sales business uses the decision tables to calculate the price of ad placements after considering the applicable discounts. Advertising Sales Management supports discounting based on ad placement attributes such as ad spaces, creative sizes, and targeting values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55387e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55387e65 ">To create decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55387e65 ">Rule Engine Designer permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55387e65 ">
              <p>To update pricing recipe:</p>
              <p>AND</p>
              <p style="margin-bottom:0;">To update pricing procedures:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55387e65 ">Salesforce Pricing Design Time permission set</td>

          </tr>
        </tbody>
      </table>

## Create Decision Tables for Ad Placement Attribute-Based Discounts

Admins must create individual decision tables for each of the ad placement attributes that the company wants to offer discounts on. For example, if the company wants to offer discounts based on ad spaces and the targeting options of an ad placement, admins must create one decision table to decide the discounts based on ad spaces and another to decide the discounts based on targeting options.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip Before creating decision tables for ad placement attribute-based discounts, work with media planners and sales reps to understand whether the company offers ad placement attribute related discounts to advertisers and agencies.

Here are the decision table configurations based on the ad placement attribute that drive the discounts:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55387e150">Discounting Attribute</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55387e153">Decision Table Configuration</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55387e156">Decision Table Conditions</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55387e159">Decision Table Results</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Discounting Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d55387e150 ">Ad spaces</td>

              <td data-label="Decision Table Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d55387e153 ">
                <ul>
                  <li>Application Usage: None</li>

                  <li>Decision Table Type: Advanced</li>

                  <li>Source Object: Ad Space Spec Product</li>

                </ul>
              </td>

              <td data-label="Decision Table Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d55387e156 ">
                <ul>
                  <li>Condition 1:<ul>
                      <li>Source Object Field: ProductId</li>

                      <li>Operator: Equals</li>

                    </ul>
                  </li>

                  <li>Condition 2:<ul>
                      <li>Source Object Field: AdSpaceSpecificationId</li>

                      <li>Operator: Equals</li>

                    </ul>
                  </li>

                  <li>Condition Type: All conditions are met (AND)</li>

                </ul>
              </td>

              <td data-label="Decision Table Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d55387e159 ">
                <p>Source Object Fields:</p>
                <ul>
                  <li> PriceAdjustmentType</li>

                  <li>PriceAdjustmentValue</li>

                  <li>Rank</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Discounting Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d55387e150 ">Creative sizes</td>

              <td data-label="Decision Table Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d55387e153 ">
                <ul>
                  <li>Application Usage: None</li>

                  <li>Decision Table Type: Advanced</li>

                  <li>Source Object: Ad Space Creative Size Type</li>

                </ul>
              </td>

              <td data-label="Decision Table Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d55387e156 ">
                <ul>
                  <li>Condition 1:<ul>
                      <li>Source Object Field: AdSpaceSpecificationId</li>

                      <li>Operator: Equals</li>

                    </ul>
                  </li>

                  <li>Condition 2:<ul>
                      <li>Source Object Field: AdCreativeSizeTypeId</li>

                      <li>Operator: Equals</li>

                    </ul>
                  </li>

                  <li>Condition 3:<ul>
                      <li>Source Object Field: AppearanceOrder</li>

                      <li>Operator: Equals</li>

                    </ul>
                  </li>

                  <li>Condition Type: All conditions are met (AND)</li>

                </ul>
              </td>

              <td data-label="Decision Table Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d55387e159 ">
                <p>Source Object Fields:</p>
                <ul>
                  <li> PriceAdjustmentType</li>

                  <li>PriceAdjustmentValue</li>

                  <li>Rank</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Discounting Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d55387e150 ">Targeting values</td>

              <td data-label="Decision Table Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d55387e153 ">
                <ul>
                  <li>Application Usage: None</li>

                  <li>Decision Table Type: Advanced</li>

                  <li>Source Object: Ad Target Segment Value</li>

                </ul>
              </td>

              <td data-label="Decision Table Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d55387e156 ">
                <ul>
                  <li>Condition 1:<ul>
                      <li>Source Object Field: Id</li>

                      <li>Operator: Equals</li>

                    </ul>
                  </li>

                  <li>Condition 2:<ul>
                      <li>Source Object Field: TargetCategorySegmentId</li>

                      <li>Operator: Equals</li>

                    </ul>
                  </li>

                  <li>Condition 3:<ul>
                      <li>Source Object Field: ServerIdentifier</li>

                      <li>Operator: Equals</li>

                    </ul>
                  </li>

                  <li>Condition Type: All conditions are met (AND)</li>

                </ul>
              </td>

              <td data-label="Decision Table Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d55387e159 ">
                <p>Source Object Fields:</p>
                <ul>
                  <li> PriceAdjustmentType</li>

                  <li>PriceAdjustmentValue</li>

                  <li>Rank</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important

The conditions in the decision table are for reference only. Make sure that your context definitions include these attributes.

1. Create the decision tables for the ad placement attributes that your company uses to drive ad placement discounts.
    
    See [Create a Decision Table](https://help.salesforce.com/s/articleView?id=ind.create_a_decision_table.htm&language=en_US).
2. [Activate the decision tables](https://help.salesforce.com/s/articleView?id=ind.activate_decision_table.htm&language=en_US).

## Configure Price Adjustment Matrix in Pricing Recipe

A pricing recipe groups decision tables that decide the price of products in Salesforce. Salesforce Pricing provides a predefined pricing recipe, NGPDefaultRecipe. Admins can associate the decision tables that they have created for ad placement attribute-based discounts to the default pricing recipe as price adjustment matrix.

To learn about how pricing recipes work, see [Manage Pricing Recipes in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_recipes.htm&language=en_US).

1. From Pricing Recipes in Setup, open NGPDefaultRecipe.
    
    See [View Pricing Recipes](https://help.salesforce.com/s/articleView?id=ind.pricing_view_pricing_recipes.htm&language=en_US).
2. Select decision tables for ad placement attribute-based discounts as price adjustment matrix of the pricing recipe.
    
    1. For each decision table, select Custom Discount as the Pricing Component type.
    2. For each decision table, map AdjustmentValue to PriceAdjustment Value and AdjustmentType to PriceAdjustmentType.
    
    See [Modify Price Adjustment Matrices](https://help.salesforce.com/s/articleView?id=ind.pricing_modify_price_adjustment_matrices.htm&language=en_US).

## Decide How Multiple Discounts for Ad Placements Impact Pricing

A procedure output resolution enables admins to decide the method in which discounts are calculated for an ad placement when multiple discounts for applicable for ad placements. For example, if an ad placement is associated with the Home Page and Sport Page ad spaces, and discounts are offered for both spaces, then the procedure output resolution decides the sequence in which discounts are applied to the ad placement.

Before you create a procedure resolution, decide the method in which discounts are applied for ad placement:

 
| Method | What It Means |
| --- | --- |
| Sequence | Each eligible discount is applied in a sequence based on the rank of the discount. For example, if a pre-roll video with a price of US $100 is eligible for a 5% discount and then a $10 discount, then the 5% discount is first applied on US $100, and then the $10 discount is applied on the discounted price of $95.. |
| Stack | All the eligible discounts are applied together. For example, if a pre-roll video with a list price of US $100 is eligible for a 5% discount and a $10 discount, then the 5% discount and the $10 discount are both applied on $100. |

1. Create procedure output resolution.
    
    See [Create a Procedure Output Resolution Record](https://help.salesforce.com/s/articleView?id=ind.pricing_create_a_procedure_output_resolution_record.htm&language=en_US).
2. From Pricing Element, select **Price Adjustment Matrix**.
3. In formula, enter either of these formulas:
    - To sequence the application of the discounts based on rank: `SEQUENCE(Rank)`
    - To stack the application of the discounts based on rank: `STACK(Rank)`
4. Select **Active** and save your changes.

## Add Price Adjustment Matrices to Advertising Sales Management Pricing Procedure

The pricing procedure that you've created for your company's ad sales business decides the price of ad placements in media plans. The pricing procedure uses pricing information from sources such as price book, price-impacting attributes, and ad placement configuration to calculate the price of ad placements in media plan. You must add the price adjustment matrices that you've created for the ad placement attribute-based discounts to the pricing procedure to ensure that the pricing procedure calculates the price of ad placements in media plans after considering the applicable discounts.

Before you add the price adjustment matrices, ensure that you've created the pricing procedure for your company's ad sales business. See [Configure Pricing Procedures for Ad Sales Business](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_pricing_configure.htm&language=en_US).

1. Open the pricing procedure that you've created for your company's ad sales business.
2. Scroll to the end of the pricing procedure and add a List Group element before the elements for Aggregate Price.
3. Within the List Group, add a List Operation element with these values: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <tbody><tr class="">
              <th style="vertical-align:top;" headers="d55387e631-option" id="d55387e635">Filter Condition Requirements</th>

              <td style="vertical-align:top;" headers="d55387e631-desc d55387e635">All Conditions Are Met (AND)</td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d55387e631-option" id="d55387e644">Condition 1</th>

              <td style="vertical-align:top;" headers="d55387e631-desc d55387e644">
                <p>Resource: MediaPlanLineItemAdSpaceAdSpaceSpec</p>
                <p>Operator: Is Not Null</p>
              </td>

            </tr>
          </tbody></table>
4. For ad placement discounts that are based on ad space specifications, add a Price Adjustment Matrix element with these values within the list group and after the list operation: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <tbody><tr class="">
              <th style="vertical-align:top;" headers="d55387e664-option" id="d55387e668">Name</th>

              <td style="vertical-align:top;" headers="d55387e664-desc d55387e668">Discount Based on Associated Ad Space Specification</td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d55387e664-option" id="d55387e677">Lookup Table Details</th>

              <td style="vertical-align:top;" headers="d55387e664-desc d55387e677">Select decision table that you created for discounts based on ad space
                specification</td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d55387e664-option" id="d55387e686">Enable Output Resolution</th>

              <td style="vertical-align:top;" headers="d55387e664-desc d55387e686">Select the checkbox.</td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d55387e664-option" id="d55387e695">Input Rule Variables</th>

              <td style="vertical-align:top;" headers="d55387e664-desc d55387e695">
                <p>Product: Product</p>
                <p>Ad Space Specification: MediaPlanLineItemAdSpaceAdSpaceSpec</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d55387e664-option" id="d55387e710">Input Variables</th>

              <td style="vertical-align:top;" headers="d55387e664-desc d55387e710">
                <p>Adjustment Type Field: Select the Constant type resource that represents the Adjustment
                  Type field in the selected decision table</p>
                <p>Adjustment Value Field: Select the Constant type resource that represents the Adjustment
                  Type field in the selected decision table</p>
                <p>Quantity: LineItemQuantity</p>
                <p>Input Unit Price: NetUnitPrice</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d55387e664-option" id="d55387e732">Resolution Variables</th>

              <td style="vertical-align:top;" headers="d55387e664-desc d55387e732">
                <p>Resolution Strategy: Select the procedure output resolution that you created.</p>
                <p>Use As List: Select Product</p>
              </td>

            </tr>
          </tbody></table>
5. Repeat steps 2 to 4 to add the list groups for creative size-based and targeting value-based discount calculations with these unique values:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d55387e752-option" id="d55387e756">Resource in List Operation Condition for Creative Size-Based Discounts</th><td style="vertical-align:top;" headers="d55387e752-desc d55387e756">MediaPlanLineItemAdCreativeAdSpaceCreativeSizeType</td></tr><tr class=""><th style="vertical-align:top;" headers="d55387e752-option" id="d55387e765">Resource in List Operation Condition for Targeting Option-Based Discounts</th><td style="vertical-align:top;" headers="d55387e752-desc d55387e765">MediaPlanLineItemAdTargetTargetValues</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d55387e773-option" id="d55387e777">Ad Space Creative Size Type in Input Rule Variables for Creative Size-Based Discounts</th><td style="vertical-align:top;" headers="d55387e773-desc d55387e777">MediaPlanLineItemAdCreativeAdSpaceCreativeSizeType</td></tr><tr class=""><th style="vertical-align:top;" headers="d55387e773-option" id="d55387e786">Ad Target Segment Value in Input Rule Variables for Targeting Value-Based Discounts</th><td style="vertical-align:top;" headers="d55387e773-desc d55387e786">MediaPlanLineItemAdTargetTargetValues</td></tr></tbody></table>
6. Save and activate the pricing procedure.

After you've configured and activated the pricing procedure, ad sales admins can add the rank, price adjustment type, and price adjustment values for ad places, creative sizes, and targeting values.

#### See Also

- [_Salesforce Help_: Add Ad Spaces](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_properties_create.htm&release=264.0.0&type=5)
- [_Salesforce Help_: Map Creative Dimensions to Supported Ad Spaces](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_properties_create.htm&release=264.0.0&type=5 "Each ad space can only serve ads of a specific set of dimensions. After you've added the ad spaces and creative size types, map the ad spaces with the creative sizes that they support.")
- [_Salesforce Help_: Add Targeting Segment Values](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_targeting_create.htm&release=264.0.0&type=5 "Target segment values are the actual values that media planners and sales reps use to define their media proposal and media plan targeting criteria. For example, USA, Canada, and Australia are values for the Country segment and High School and Masters are values for the Education Level segment.")