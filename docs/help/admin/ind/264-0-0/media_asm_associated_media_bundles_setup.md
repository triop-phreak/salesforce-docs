---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff1db7bd213ccb95eac16334f4018bdc5ae6ccc4364d58e84e1ea0d1bf38ae67
title: Associated Media Bundles Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_associated_media_bundles_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_associated_media_bundles_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e70649184745e7d068d3dd899dd5802daa96cc12ffd578a134d1a0e5b49dc78f
description: Use associated media bundles to deliver integrated proposals to advertisers and agencies. Set up auto-add rules so that when you add a product to the media planning grid, associated products across media types are automatically added. To support associated media bundles, extend the media placement grid configuration to honor package codes and product codes. Advertising Sales Management uses Business Rules Engine (BRE) and Omnistudio components to support the addition of associated media placements to the media planning grid.
products:
  - Media
release: "264"
---
# Associated Media Bundles Setup

Use associated media bundles to deliver integrated proposals to advertisers and agencies. Set up auto-add rules so that when you add a product to the media planning grid, associated products across media types are automatically added. To support associated media bundles, extend the media placement grid configuration to honor package codes and product codes. Advertising Sales Management uses Business Rules Engine (BRE) and Omnistudio components to support the addition of associated media placements to the media planning grid.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

## Set Up the Relationship Between Associated Media Products

Use these instructions to set up the relationship between associated media products.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20308e126">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20308e126 ">To access Media Cloud advanced features</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20308e126 ">Media CloudPlus Runtime</td>
              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Product Relationships**.
2. Click **New**, and enter values for these fields.
    
    - Product Relationship Name. A unique name for the product relationship.
    - Product. The product that's directly added to the media planning grid.
    - Related Product. The product that you want to associate with the first product.
    - Relationship Type. At present, Auto-Add is the only supported value.
    - AddMode. At present, asRoot is the only supported value.
    - Quantity. The quantity of the product to be added to the media planning grid. This value is set to 1 by default.
3. Save the product relationship.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note Create a product relationship for each product association. For example, to associate Products B and C with Product A, such that when you add Product A to the media planning grid, products B and C are automatically added to the grid, then create two product relationships; one to associate Product B with Product A, and the other to associate Product C with Product A.

## Set Up Auto-Add Vlocity Rules

Use these instructions to set up auto-add.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20308e223">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20308e223 ">To access Media Cloud advanced features</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20308e223 ">MediaCloudPlus Runtime</td>
              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Vlocity Rules**.
2. Click **New** and enter a name and description for the rule.
    
    Make sure that you set the rule to "This defines Configuration rule that applies to Quote Line Item<QuoteLineItem> and is Active."
3. In the Filters and Actions List, filter by Actions.
4. Select the newly created product relationship, and click **Add to Rule Action**.
5. To run this rule when a product is added to the media planning grid, [run the Generate Compile Data EPC job](https://help.salesforce.com/s/articleView?id=ind.comms_epc_generate_compile_data.htm&language=en_US).

## Configure the Decision Matrices

To add default values on the ad quote line item fields, configure the AdSalesMultiMedia decision matrix. The decision matrix for adding associated media products has Product Code, Package Code, and Media Type as input columns, and Input and Default Values as output columns.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20308e313">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20308e313 ">To access Media Cloud advanced features</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20308e313 ">MediaCloudPlus Runtime</td>
              </tr>
            </tbody>
          </table>

To apply defaults for multimedia products, when adding products to the media planning grid, download the [sample decision matrix CSV file](https://volt.my.salesforce.com/sfc/p/o0000000ikm8/a/qg000001eku5/bxvbt0gfb_zs2t9rfi.nfjtvytlgo20yk_wnjyrqjhq).

When you configure the decision matrix, follow these rules.

- Associated products must have configured product relationships.
- Default values are applied only to ad quote line fields.
- For custom attributes, configure default values from the Vlocity Product Console when you set up the product.
- The only valid inputs are the Product Code, configured from the Vlocity Product Console, and the Media Type. The valid outputs are comma-separated values of the ad quote line API names.
- To configure the decision matrix for a standalone product, then the Product Code is the value configured in Vlocity Product Console, the Package Code is `NONE`, and the Media Type is the default value. For example, consider the standalone product Digital Banner. In this case, the Product Code is `AD-DG-BANNER` (configured in Vlocity Product Console), the Package Code is `NONE`, and the MediaType is Digital.
- To configure the decision matrix for a bundle product, then the Product Code is the value configured in Vlocity Product Console, the Package Code is the Product Code of the bundle, and the Media Type is the default value. For example, consider a digital bundle containing a Digital Audio and Digital Video product. In this case, the Product Code is `AD-DG-AUDIO` (configured in Vlocity Product Console), the Package Code is `AD-DG-BUNDLE` (because the product is a child of the Digital Bundle), and the Media Type is Digital.
- To set the default for multiple fields, add the ad quote line field API names as comma-separated values. For example, to apply default for ad space specifications and priority for the digital media type, pass the API names in the ad quote line entity. Assuming that the audio pre roll ad space specification is present for the product that you’re adding, this is what the quote line field API names look like in the code:
    
    ```
    AdSpaceSpecificationId:Audio Pre Roll,AdPlacementPriorityType:Standard
    ```
    
    In this example, AdSpaceSpecificationId is the field API name for the ad space specification, and Audio Pre Roll is the value that you want to default to. AdPlacementPriortyType is the field API name and standard is value that you want to default to.
- To set multiple values for a single field, then add a semicolon (;) as the delimiter. This delimiter identifies that you can assign multiple values for the field. For example, to apply multiple defaults to ad space sizes, and assuming that the ad creative size types are configured for the product, then pass the field API name and default values this way:
    
    ```
    AdCreativeSizeTypes:Leaderboard Standard;Leaderboard Desktop
    ```
    
    Here, AdCreativeSizeTypes is the field API name, and Leaderboard Standard and Leaderboard Desktop are the values that you want to default to.
- For dependent fields, configure all the dependent fields in the decision matrix table. For example, if AdCreativeSizeTypes is dependent on AdSpaceSpecificationId, and you want to set the default for AdCreativeSizeTypes, then also set the default for AdSpaceSpecificationId.
- For Radio, Print, and TV media types, the default header values are Plan Type, Calendar Type, Issue Type, Deal Type, or Sell Type. You can configure the Decision Matrix to ensure that when you add a product for these media types, you can specify the plan, calendar, or deal type that these products belong to. To configure the decision matrix to support this capability, make sure there's a row with Product Code and Package Code set to NONE, and the Media Type set to Radio, Print, or TV, based on the context.
- For Radio, Print, and TV media types, the default header values are Plan Type, Calendar Type, Issue Type, Deal Type, or Sell Type. To configure the default header values, the output for each media type must be as in the table.
    
         
    | Media Type | Plan Type | Calendar Type | Deal Type | Sell Type | Default Value |
    | --- | --- | --- | --- | --- | --- |
    | Radio | calendar | weekly |   |   | RadioCalendarType:weekly,RadioPlanType:calendar |
    | Radio | calendar | daily |   |   | RadioCalendarType:daily,RadioPlanType:calendar |
    | Radio | standard |   |   |   | RadioPlanType:calendar |
    | Print | multi-issue |   |   |   | PlanType:multi-issue |
    | Print | per-issue |   |   |   | PlanType:per-issue |
    | TV |   | weekly | Channel Led | Spot | tvCalendarType:weekly, tvDealType:sfiAdsChannelLedLabel, tvSellType:spot |
    | TV |   | daily | Channel Led | Spot | tvCalendarType:daily, tvDealType:sfiAdsChannelLedLabel, tvSellType:spot |
    | TV |   |   | Channel Led | Ad Time | tvDealType:sfiAdsChannelLedLabel, tvSellType:adTime |
    | TV |   |   | Program Led | Ad Time | tvDealType:sfiAdsProgramLedLabel, tvSellType:adTime |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note You can add TV bundles only if the Deal Type is Program Led and the Slot Type is Ad Time. For example, if you want to add a TV bundle to the decision matrix, the default value is `tvDealType:sfiAdsProgramLedLabel, tvSellType:adTime`. If you want to add a combination of standalone TV products and TV bundles, the Deal Type must be set to Program Led.
- To configure default values for a custom field, include the orgNameSpace as the key in the Default Value. For example, if your project has a custom picklist field on the ad quote line entity, and you want to default the field to value, then use the configuration `<Field_API_Name>: <default option>`.
- Only these fields are supported:
    
    - Text
    - Integer
    - Double
    - Reference
    - Picklist
    - Multiselect list

To configure the decision matrix, complete these steps.

1. From the App Launcher, find and select **Business Rules Engine**.
2. From the app navigation menu, select **Lookup Tables**.
3. Click **AdSalesMultiMedia**, and go to **Related**.
4. Click the decision matrix version that you want to update.
5. Create a decision matrix version and update the desired values in the decision matrix.

**See Also:**

[Create Standard Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.create_standard_decision_matrices_0.htm&type=5&language=en_US)