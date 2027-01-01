---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bd57d64006374cc0e3fbb29a54db1d0f88db0ac40ebc99f3404224bebe21ac7
title: Set Up Campaign Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_setup_campaign_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_setup_campaign_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 028d4dfccc080d5d991e326c2a009b917f10c63a40ed9f787c15c97fc5bfddf1
description: Customize your Campaigns page layout for Distributed Marketing to include the Distributed Marketing MCDM Campaign Messages component. This component provides access to review Marketing Cloud Engagement messages within the connected journey, preview content, send messages, and more. Think of the Campaign Messages component as a Distributed Marketing campaign’s home base for campaign sends.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Set Up Campaign Messages

Customize your Campaigns page layout for Distributed Marketing to include the Distributed Marketing MCDM Campaign Messages component. This component provides access to review Marketing Cloud Engagement messages within the connected journey, preview content, send messages, and more. Think of the Campaign Messages component as a Distributed Marketing campaign’s home base for campaign sends.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30007e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30007e38 ">To create, edit, and delete page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30007e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note All users with the DM Standard permission set and licenses are able to perform a Segmented Send. To allow your users to perform a Bulk Send, assign the DM Bulk Send permission set.

1. In Salesforce, navigate to **Setup**.
2. Enter Lightning App Builder in Quick Find, and click **Lightning App Builder**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note Distributed Marketing installs a sample record page: ConnectedCampaign. To use that default Distributed Marketing record page for campaigns, click **View** on the ConnectedCampaign Lightning page, and begin with step 13. Otherwise, continue to the next step to create a custom layout.
3. Click **New**.
4. Click **Record Page**.
5. Click **Next**.
6. Create a Label, for example Distributed\_Marketing\_Campaign.
7. Select **Campaign** as the Object.
8. Click Next.
9. Click **Choose Page Template** or **Clone Salesforce Default Page**.
10. Click **Finish**.
11. Drag the **MCDM Campaign Messages** component onto the page.
12. Save.
13. Click **Activation**.
14. Assign a default page setting.
15. To return to Setup, click **![Back](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/mc_cross-cloud_products/images/Back.png)**