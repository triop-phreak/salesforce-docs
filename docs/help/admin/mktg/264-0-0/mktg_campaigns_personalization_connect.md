---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdbfa8e246f112f8f9beb6597f8b35bc571011f86025db679d67e37bbfc11d6a
title: Connect a Personalization Campaign to a Marketing Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_campaigns_personalization_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_personalization_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b2c5e90f0ab8f6d06992e862252b550e98e151b086f88a00fa5bfc369675d66
description: Enhance marketing campaigns by creating and connecting Personalization campaigns.
products:
  - Marketing
release: "264"
---
# Connect a Personalization Campaign to a Marketing Campaign

Enhance marketing campaigns by creating and connecting Personalization campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition</span>. Creating personalization campaigns requires editions with the Salesforce Personalization add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76669e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76669e69 ">To manage and edit Campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76669e69 ">
              <p>Marketing Cloud Manager permission set, Marketing Cloud Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View
                Flows and Create and Edit Flows user permissions AND Permissions to all elements
                in the flow</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76669e69 ">To configure a Personalization campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76669e69 ">Personalization User</td>

          </tr>
        </tbody>
      </table>

When adding a personalization campaign to a marketing campaign, keep these considerations in mind:

- Before you begin, make sure to set up Salesforce Personalization. See [Set Up Personalization Features in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_data_graph_setup.htm&language=en_US) for more information.
- Creating and connecting a personalization campaign from a marketing campaign requires defining a business unit for the data space that the personalization campaign runs on. You can connect only one business unit to a data space. See [Business Units in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.bu_get_started_with_business_units.htm&language=en_US) for more information.
- You can connect only one personalization campaign to a marketing campaign at a time.

To add a personalization campaign to a marketing campaign:

1. From the Campaigns tab, create or edit a campaign.
2. Specify or modify the name of your campaign, enter the details that you need, and save your changes.
3. Click **Get Started** next to **Personalization** on the Campaign page.
    
    Adding Personalization to a campaign requires that the campaign flow have a business unit assigned. If you don’t have a business unit configured for use by the campaign, contact your Salesforce admin to add one.
4. Click **Go to Guided Setup** to start configuring your personalization campaign.
5. Create a personalization campaign.
    
    See [Create a Personalization Campaign](https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_create.htm&language=en_US) for more information.