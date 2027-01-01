---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d8a0059bd551009a79c380c53513ed2c5eaab05bc6066f8f3ae5653529c33d9
title: Create Media Proposals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_proposal_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_proposal_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1330dc8e68dde885e74028752befda16a53a281f3c06ed6e979b4dd0edb72670
description: Sales reps can create an opportunity based on the request for proposal (RFP) of an advertiser or agency's advertisement campaign and then use the Proposal Builder to manage all the proposals for the campaign. On the Proposal Builder, sales reps can create and manage multiple proposals. The Proposal Builder also enables sales reps to create pitch decks for the campaign using one or more proposals.
products:
  - Media
release: "264"
---
# Create Media Proposals

Sales reps can create an opportunity based on the request for proposal (RFP) of an advertiser or agency's advertisement campaign and then use the Proposal Builder to manage all the proposals for the campaign. On the Proposal Builder, sales reps can create and manage multiple proposals. The Proposal Builder also enables sales reps to create pitch decks for the campaign using one or more proposals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74462e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74462e62 ">To create media proposals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74462e62 ">
              <p>Media Cloud Runtime permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Product Catalog Management Viewer permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before sales reps create a media proposal, they must work with the ad sales admin to ensure:

- The ad products that are required for a proposal are available in Salesforce.
    
    See [Ad Products and Services](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_products.htm&release=264.0.0&type=5 "Familiarize yourself with how ad products of your company are represented in Salesforce and how you can create records to manage products and their pricing in Salesforce.").
- The targeting criteria that the sales reps want to use for the proposal is available in Salesforce.
    
    See [Configure Your Audience Targeting Options](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_targeting.htm&release=264.0.0&type=5 "The audience that advertisers and agencies want to target through their advertisement campaigns vastly differ based on their campaign objectives. A publisher must ensure that the audience targeting options that they have for their ad products are robust enough to the meet various advertiser and agency requirements. The ad sales admin can configure a wide variety of targeting options and decide the targeting options that are available for media planners and sales reps to choose from for their media proposals and media plans. Ad sales admins can also create targeting options that are tailored for specific products.").

## Create Proposals for Advertisement Campaigns

1. From the opportunity for which you want to create a proposal, click ![Dropdown quick action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/resources-product/images/menu_down_arrow.png), and select **Manage Media Proposals**.
2. On the Ad Brief Details section, add the primary details of the proposal and save your changes.
    
    After you save your changes, a quote and an ad quote are created. The quote is associated with the opportunity and the ad quote is associated with the quote.

## Add Ad Placements for Proposal

1. Expand the Proposal Line Items section and click **Add Placements**.
2. Select the price book that decides the price of the proposal's ad placement and click **Save**.
3. Select the catalog that consists of the ad products that you want to add to the proposal and click **Next**.
4. Select one or more ad products or ad product bundles, and add them to the proposal.
    
    To easily find the ad products or ad products bundles that you want to add, filter ad products by category.
5. Save your changes.
    
    After you add the ad products, ad quote lines are created for each ad placement and the ad quote lines are associated with the proposal's quote.

## Add Targeting Criteria for Proposal

1. Expand the Targeting Criteria section and click **Add Targeting Criteria**.
2. On Targeting Criteria, select your targeting category.
    
    For example, select the category as Demographic.
3. From selected targeting category, expand one of the segments.
    
    For example, expand Age Group.
4. Select whether the targeting criteria must include or exclude specific segment values.
    
    For example, select Included as the Filter Type.
5. From the list of available segment values, select the values that you want to include or exclude based on the filter type.
    
    For example, include the 18-34 age group.
6. Save your selection for the category.
7. Repeat steps 2 to 6 for the other targeting categories that you want to use in the targeting criteria.

After your proposal is ready, you can view its related quote from the Quotes related list of the opportunity that the proposal was created for. To help easily identify quotes that are created for proposals, the quote names are prefixed with 'Proposal'.