---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1439f95eb1bac10137913771e1ee4bbd5a6ed53ddce6709db18260eb7dad8e08
title: Bulk Send a Message from a List View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_bulk_send_from_list_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_bulk_send_from_list_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ea95bb22ba36ac291724fc89dedf104430671cfdbefb81cf26e68b00dc21d9a
description: Business users can start a bulk Quick Send message directly from a contact, lead, or account list view. List views can contain up to 100,000 recipients, and they support audience-level user personalization.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Bulk Send a Message from a List View

Business users can start a bulk Quick Send message directly from a contact, lead, or account list view. List views can contain up to 100,000 recipients, and they support audience-level user personalization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6966e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6966e38 ">To use Bulk Send from a List View:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6966e38 ">
              <ul>
                <li>DM Administrator License permission set and Administrator permission (mcdm_15
                  namespace) or DMStandard License permission set and Standard permission (mcdm_15
                  namespace) is required.</li>

                <li>DM Bulk Send permission set</li>

                <li>API Enabled system permission</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, navigate to a list view.
2. Select the **Bulk Quick Send** button.
3. Select a message.
4. Click the pencil icon.
5. Optionally, customize the message.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note
    
    - Your organization determines the content you can customize, so it's possible you can't modify certain messages. You can still send the message.
    - You can preview for the first 100 recipients.
    - Any customizations made apply to all recipients.
6. Select **Prepare Bulk Send**. The system redirects you to the new Bulk Send Job record. The message is ready to send when the system updates the Status field to Waiting.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note
    
    - If the user who prepares the send is different from the user who starts the send, the User ID stored in the Marketing Cloud Engagement event data extension (sfUserId) is the user who prepares the send.
    - If your organization uses the Collaborative Campaigns (Auto Send) feature, you can add up to 100,000 members for a given Auto Send campaign, or a total of 100,000 members across campaigns scheduled at the same time by the same person. If you exceed the 100,000 member limit, the Auto Send only sends 100,000. If your audience is greater than 25000 members total across multiple campaigns to send to, consider staggering the sends in 5-minute intervals.
7. To start the send, select **Start** on the Bulk Send component. The send is complete when the Bulk Send Job’s Status changes to Complete.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note Sending is complete when the system updates the Status field to Complete. You can view send errors after the Bulk Send is finished.