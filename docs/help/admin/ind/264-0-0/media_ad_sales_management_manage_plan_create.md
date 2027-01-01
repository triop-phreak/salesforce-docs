---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f87a72b48330839008360131d2345b0901d70d5261d08e83f86ee43b33f1e252
title: Create a Media Plan in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_plan_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34a713137c4643c10488f497bbdbdd2ac1783ab7c7dbd5e857c7d6b331dd8946
description: Media planners can create media plans after advertisers or agencies have signed off on the proposal that the publisher shared for their advertisement campaign or in parallel after the media planner analyzes the campaign objectives. Sometimes, depending on the campaign timelines, media planners directly start with the media plan and use the media plan as the proposal while engaging with advertisers and agencies.
products:
  - Media
release: "264"
---
# Create a Media Plan in Advertising Sales Management

Media planners can create media plans after advertisers or agencies have signed off on the proposal that the publisher shared for their advertisement campaign or in parallel after the media planner analyzes the campaign objectives. Sometimes, depending on the campaign timelines, media planners directly start with the media plan and use the media plan as the proposal while engaging with advertisers and agencies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75777e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75777e63 ">To create a media plan:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75777e63 ">Media Cloud Runtime permission set</td>

          </tr>
        </tbody>
      </table>

Before media planners can create a media plan for an advertisement campaign, they must make sure that an opportunity is already available in Salesforce for the campaign. If an opportunity isn't available, the media planner can create the opportunity with the campaign details or ask the sales reps assigned to the advertiser or agency to create the opportunity. See [Manage Advertisement Campaigns](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_opportunity.htm&release=264.0.0&type=5 "Publishers typically receive details about prospective advertisement campaigns from advertisers and agencies through request for proposals (RFPs). The sales rep whose assigned to the advertiser or agency use the information in the RFPs to create advertisement campaign opportunities in Salesforce.").

1. From the opportunity of the advertisement campaign, click ![Dropdown quick action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/resources-product/images/menu_down_arrow.png), and select **Create Media Plan**.
2. Review the details of the advertisement campaign and then enter the media plan details:
    
    - Plan Name: Enter the name of the media plan
    - Budget: Enter the budget of the media plan based on the budget of the campaign
    - Start and end dates: Enter the period during which the media plan is proposed to run based on the campaign period.
    - Media Type: Select **Digital**.
    
    For term-based subscriptions, Salesforce automatically populates the end date when you add a media placement. To update the subscription term, first clear the end date field, and then enter the updated term. Salesforce recalculates the new end date. If you don't clear the end date first, Salesforce interprets the subscription as date-based.
3. Save your changes.