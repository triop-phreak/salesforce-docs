---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d70f06eb329a46535b7878153661f3bcc261bc109f04f0d0f9459269ca931cf
title: Set Default Personalization for a Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_set_default_personalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_set_default_personalization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02591d9143c12cd2e41d8b554f95930027f78bb146f164c9dbde5f0d9e5bc4d2
description: As a standard Distributed Marketing user, streamline your Distributed Marketing experience by creating default customizations for message templates within specific campaigns. These customizations can be modified for individual recipients when you review them before sending.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Set Default Personalization for a Campaign

As a standard Distributed Marketing user, streamline your Distributed Marketing experience by creating default customizations for message templates within specific campaigns. These customizations can be modified for individual recipients when you review them before sending.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33069e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33069e38 ">To set default personalization for campaign messages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33069e38 ">DMAdministrator License permission set and Administrator permission (mcdm_15
              namespace) or DMStandard License permission set and Standard permission (mcdm_15 namespace)
              is required.</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, navigate to your campaign.
2. In the Campaign Messages component, click **Message Settings** in the Settings menu.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip You can also click the eyeball icon to open up message defaults for specific messages.
3. On the Edit tab, select a message to preview.
4. To open a preview where editable content areas are highlighted, select Edit.
5. Hover over and select any highlighted content area to edit it.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip You can modify customizations for individual campaign members when you review them before sending.
6. For campaigns with multiple messages, click **![Previous Message Next Message Buttons](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/mc_cross-cloud_products/images/Previous_Message_Next_Message_Buttons.png)** to select another message.
7. Save your campaign personalization defaults.

#### See Also

- [Personalize Campaign Messages](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_personalize_messages.htm&release=264.0.0&type=5 "As a Distributed Marketing user, you can personalize the message content for contacts, leads, or person accounts to receive campaign messages.")
- [Review Pending Campaign Members](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_review_pending_campaign_members.htm&release=264.0.0&type=5 "After contacts, leads, or person accounts are added to campaigns, review the new campaign members and personalize messages before sending. Use data filters to personalize messages for segments of campaign members, or select a single campaign member to make modifications for just one recipient.")