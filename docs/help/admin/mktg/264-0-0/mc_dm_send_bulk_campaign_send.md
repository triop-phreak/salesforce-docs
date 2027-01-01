---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51de57f44ae8d4dc8315a3e812f9b27786bed618c0184b59f9d9ce1d510decc1
title: Bulk Send a Campaign Send
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_send_bulk_campaign_send.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_send_bulk_campaign_send.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 502c680bc255beab3377fb6194e014f850542462422cde589831e16e1e214c37
description: Use a Bulk Campaign Send when you want to message large groups of individuals at once without making individual modifications. You can modify content for the entire audience, and you can review the entire audience before sending. However, you can’t personalize messages for individuals or groups. Bulk Campaign Sends are optimized for speed, and they work best when your target audience is more than 1,000 individuals.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Bulk Send a Campaign Send

Use a Bulk Campaign Send when you want to message large groups of individuals at once without making individual modifications. You can modify content for the entire audience, and you can review the entire audience before sending. However, you can’t personalize messages for individuals or groups. Bulk Campaign Sends are optimized for speed, and they work best when your target audience is more than 1,000 individuals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25712e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25712e38 ">To send a Bulk Campaign Send:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25712e38 ">
              <ul>
                <li>DMAdministrator License permission set and Administrator permission (mcdm_15 namespace)
                  or DMStandard License permission set and Standard permission (mcdm_15 namespace)</li>

                <li>DM Bulk Send</li>

                <li>API Enabled system permission</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To send a Bulk Send message:

1. In Salesforce, navigate to a Campaign record.
2. In the Campaign Messages component, select the **Bulk Send** button.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note If Bulk Send isn’t an option, there aren’t any campaign members available to send to.
3. Optionally, customize the message.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note
    
    - Your organization determines the content you can customize, so in certain cases you can't modify some of the messages. You can still send the message.
    - You can preview for the first 100 recipients.
    - Any customizations made apply to all recipients.
    - You can customize one SMS message per campaign.
4. Select **Prepare Bulk Send**. The system redirects you to the new Bulk Send Job record. The message is ready to send when the system updates the Status field to Waiting.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note If your organization uses the Collaborative Campaigns (Auto Send) feature, you can add up to 100,000 members for a given Auto Send campaign, or a total of 100,000 members across campaigns scheduled at the same time by the same person. If you exceed the 100,000 member limit, the Auto Send only sends 100,000. If your audience is greater than 25,000 members total across multiple campaigns to send to, consider staggering the sends in 5-minute intervals.
5. To start the send, select **Start** on the Bulk Send component. The send is complete when the Bulk Send Job’s Status changes to Complete.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note Sending is complete when the system updates the Status field to Complete. You can view send errors after the Bulk Send is finished.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_example.png)

Example

You manage a large book of business and work for an organization that publishes thought leadership articles and resources regularly. You publish a monthly newsletter that helps filter through the noise and highlight the most relevant topics and trends. This workflow is great because you want to reach your entire book quickly without personalizing for subsegments of individuals.