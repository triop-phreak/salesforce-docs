---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 412b333b1dde30f0e5790db5187445485be229862e252d66fa1114653d9a5861
title: Configure Pricing Procedures for Ad Sales Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_pricing_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_pricing_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04462a99d448ebd3ffea59d066452b9a92a27228fef4ee52faf75299861bfef8
description: "Create a pricing procedure using the Advertising Sales Management: Default Ad Placement Pricing Procedure expression set template to make sure that the prices for ad placements and services added to a media plan are automatically calculated based on pricing strategies unique to ad sales. Also, configure the Product Discovery Pricing Procedure template to ensure that media planners and sales reps are able to view the prices of ad products and services when they add them to media proposals and media plans."
products:
  - Media
release: "264"
---
# Configure Pricing Procedures for Ad Sales Business

Create a pricing procedure using the Advertising Sales Management: Default Ad Placement Pricing Procedure expression set template to make sure that the prices for ad placements and services added to a media plan are automatically calculated based on pricing strategies unique to ad sales. Also, configure the Product Discovery Pricing Procedure template to ensure that media planners and sales reps are able to view the prices of ad products and services when they add them to media proposals and media plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54149e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54149e63 ">To configure a pricing procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54149e63 ">Salesforce Pricing Design Time User permission set</td>

          </tr>
        </tbody>
      </table>

Before you configure pricing procedures, ensure that you've created and activated a custom context definition by extending the standard MediaPlanTransactionContext context definition. For more information, see [Extend the Context Definition for Ad Sales Lifecycle](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_context_extend.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note You can update the pricing procedure to incorporate additional Salesforce Pricing features. See [Design Your Pricing Model in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.pricing_salesforce_pricing.htm&type=5&language=en_US).

## Create Pricing Procedure for Ad Placements and Services

1. From the App Launcher, search and select **Expression Set Templates**.
2. Click **Advertising Sales Management: Default Ad Placement Pricing Procedure**.
    
    The expression set template opens in a new tab.
3. Click **Save As** | **New Pricing Procedure**.
4. Give the pricing procedure a name and save it.
5. From the App Launcher, search and select **Pricing Procedures**.
6. Open the pricing product you create and click **Edit**.
7. From Context Definition, select the context definition that you created by extending the MediaPlanTransactionContext context definition.
8. Save your changes.
9. Open the latest pricing procedure version and activate it.

## Configure Pricing Procedure to Display Prices During Product Selection

To learn about how you can configure the pricing procedure product prices when media planners and sales reps add products to their media proposals and media plans, see [Set Up Product Discovery Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.set_up_product_discovery_pricing_procedures.htm&language=en_US). When you configure the pricing procedure, ensure that you select the context definition that you created by extending the ProductDiscoveryContext context definition.