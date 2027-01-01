---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83935201e4a04875c2edbec89e40c973d97e7c4683da180286d10080e4089823
title: Create Opportunities and Ad Opportunities for Advertisement Campaigns in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_opportunity_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_opportunity_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8231dffd5cd1a64ec49cddd294e25cd5cf3f10a68842109ea6124bee20632f1f
description: Sales reps can create opportunities and ad opportunities to collate information they have received from advertisers and agencies about advertisement campaigns through request for proposals (RFPs) or other sources such as emails.
products:
  - Media
release: "264"
---
# Create Opportunities and Ad Opportunities for Advertisement Campaigns in Advertising Sales Management

Sales reps can create opportunities and ad opportunities to collate information they have received from advertisers and agencies about advertisement campaigns through request for proposals (RFPs) or other sources such as emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85322e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85322e65 ">To create opportunities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85322e65 ">Create on Opportunities</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85322e65 ">To create ad opportunities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85322e65 ">Media Cloud Runtime permission set</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip If you want to automate the process of creating opportunities and ad opportunities for advertisement campaigns, ask your Salesforce admin to set up an automation using [Intelligent Document Automation](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_additional_intelligent_document_automation.htm&release=264.0.0&type=5 "Admins can set up Intelligent Document Automation to automate the process of extracting information from PDFs and images that advertisers and agencies share as part of request for proposals (RFPs) and create Opportunity and Ad Opportunity records for advertisement campaigns. After admins set up Intelligent Document Automation, sales reps can upload RFP documents they receive from advertisers and agencies, and the automation takes care of creating advertisement campaign records.").

## Create an Opportunity for Advertisement Campaigns

1. From the navigation bar of the Media Ad Sales Management app, click **Opportunities**.
2. Click New and enter the details of the advertisement campaign, including the account of the advertiser or agency that the campaign belongs to.
3. Save your changes.

After you create an opportunity, add the campaign information that's more specific to ad sales business to a related ad opportunity of the opportunity.

## Create an Ad Opportunity for Advertisement Campaigns

Though you can add multiple ad opportunities to an opportunity, Salesforce recommends that you create only one ad opportunity for an opportunity. This one is to one relationship ensures that media planners have a holistic view of the campaign requirements when creating media plans for the campaign.

1. On the Ad Opportunities related list of an opportunity, click **New**. If you can't find the Ad Opportunity related list, you can navigate to the Ad Opportunity list view from the App Launcher.
2. From deal Type, select **Direct-sales**.
3. From Media Type, select **Digital**.
4. For Campaign Start Date and Campaign End Date, enter the start and end dates and times of the campaign period.
5. From Campaign Strategy, select a strategy.
6. For Campaign Identifier, enter the unique identifier of the advertisement campaign in external systems such as ad server instances.
7. Save your changes.