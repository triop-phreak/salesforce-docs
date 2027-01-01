---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b1dd445e6a5f220be0381dfbe82cb3de65c6d8388eea36927de6e49da966264
title: Change Journey Connected to a Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_change_journey_connected_to_campaign.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_change_journey_connected_to_campaign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01f5b1b81d4535fe0003f1dcb000e6c9cb7072e889a147a918558db00d03d31c
description: Before or after campaign members are added to a campaign or a child campaign is created, you can change the journey connected to the campaign through Distributed Marketing. After saving, an association between a campaign and a journey is required.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Change Journey Connected to a Campaign

Before or after campaign members are added to a campaign or a child campaign is created, you can change the journey connected to the campaign through Distributed Marketing. After saving, an association between a campaign and a journey is required.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28297e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28297e38 ">To change the connected journey:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28297e38 ">DMAdministrator License permission set and Administrator permission (mcdm_15
              namespace)</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, navigate to the campaign to reconnect.
2. Under Settings, click **Manage Journey**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note Child campaigns inherit the connected journey from their parent campaigns. The connected journey can’t be modified.
3. Search for and select the Marketing Cloud Engagement journey associated with this campaign.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip To select a journey from a different business unit, remove the selected journey. Then, search for and select a new business unit and a new journey.
4. Save.
    
    The journey is connected. Send email activities on the connected journey populate the Campaign Messages component.