---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0c4404240f342a2ee46580729ec0e2e447fc979d9d1e8076526a9fcd6006272
title: Add a Journey to a Campaign in Marketing Cloud Engagement+
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_journey_campaign_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_journey_campaign_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e8bd4328fc4b9a6fa1a16a6985048efc3b554fc5976aefb68d4c8b706f54de2
description: Organize your existing journeys in Marketing Cloud Next by adding them to campaigns. Adding your campaigns to journeys is a great way to view all of your journeys that are related to a specific theme or objective.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Add a Journey to a Campaign in Marketing Cloud Engagement+

Organize your existing journeys in Marketing Cloud Next by adding them to campaigns. Adding your campaigns to journeys is a great way to view all of your journeys that are related to a specific theme or objective.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement <strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63710e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63710e71 ">To add a journey to a campaign <span>Marketing Cloud Next</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63710e71 ">A Salesforce account with the Marketing Cloud Manager permission set</td>

          </tr>
        </tbody>
      </table>

Adding journeys to campaigns also gives you valuable reporting insights. When you add journeys to your campaigns, the unified reporting tools for Marketing Cloud Next automatically include the sending and engagement metrics for those journeys. You can view metrics for journey events by using the built-in, ready-to-use dashboards, or you can use the analytics tools to create custom reports.

A journey can be associated with one campaign. You can add a journey to a campaign only if it has a status of Draft, Running, Finishing, Pause, or Stopped. A campaign can include a maximum of 20 journeys.

You can add a journey to a campaign from within Journey Builder in Marketing Cloud Engagement, or from within the Campaigns section of Marketing Cloud Next.

## Add a Journey to a Campaign from Engagement

We’ve added some shortcuts that help you quickly add journeys to your Marketing Cloud Next campaigns.

This video shows how to add a journey to a campaign from Journey Builder in Marketing Cloud Engagement.

1. Log in to Marketing Cloud Engagement.
2. In Journey Builder, select a journey.
3. At the top of the page, click **Connect to Campaign**.
    
    Marketing Cloud Next opens in a new window or tab.
4. Select the campaign that you want to add the journey to.

When you finish, return to Journey Builder and refresh the page. An icon (![A small orange square with a round compass in the center, indicating that a journey is connected to a campaign.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mke_journey_campaign_connected.png)) appears next to the name of the journey to indicate that it’s part of a campaign.

## Add a Journey to a Campaign from Marketing Cloud Next

If you’re logged in to Marketing Cloud Next, you can add a journey to a campaign directly.

This video shows how to add a journey to a campaign from within Marketing Cloud Next.

1. Log in to Salesforce.
2. On the App Launcher, select **Marketing**.
3. On the Campaigns tab, select the campaign that you want to add the journey to.
    
    Alternatively, to add the journey to a new campaign, click **New**, and then follow the prompts.
4. Next to Journeys, click the plus sign (**+**).
5. Select the journeys to add to the campaign, and then click **Add**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note The list of available journeys contains only those journeys that aren’t associated with campaigns, and that are in the data spaces you have access to.