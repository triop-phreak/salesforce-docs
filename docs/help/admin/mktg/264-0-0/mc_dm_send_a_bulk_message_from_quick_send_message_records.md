---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aacf810e5b949c66e967706ae5f23a4f3b82217c19a0cefd1a5ad6cfbd3bb4ec
title: Bulk Send a Message from a Quick Send Message Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_send_a_bulk_message_from_quick_send_message_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_send_a_bulk_message_from_quick_send_message_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 712f9734884ac09744fb6e033b1b08c9b80972b9ae0a62c8e281670f9c119cbd
description: Send a single message to up to 100,000 contacts, leads, or person accounts from any Quick Send message record using Salesforce list views. SMS messages aren't available in Bulk Quick Send.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Bulk Send a Message from a Quick Send Message Record

Send a single message to up to 100,000 contacts, leads, or person accounts from any Quick Send message record using Salesforce list views. SMS messages aren't available in Bulk Quick Send.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17038e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17038e38 ">To use Bulk Quick Send:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17038e38 ">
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

1. In Salesforce, navigate to a Quick Send message record.
2. In the Audience component, select the **Bulk Send** tab.
3. Search for and select any list view.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip Contact or lead list view names are prefixed with the object type. For example, Contact - White Glove Contacts. If you’re using person accounts, you target the contact list views. Account list views aren’t available.
4. Click the pencil icon.
5. Optionally, customize the message.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note
    
    - Your organization determines the content you can customize, so it's possible you can't modify certain messages. You can still send the message.
    - You can preview for the first 100 recipients.
    - Any customizations made apply to all recipients.
6. Select **Prepare Bulk Send**. The system redirects you to the new Bulk Send Job record. The message is ready to send when the system updates the Status field to Waiting.
    - If the user who prepares the send is different from the user who starts the send, the User ID stored in the Marketing Cloud Engagement event data extension (sfUserId) is the user who prepares the send.
    - If your organization uses the Collaborative Campaigns (Auto Send) feature, you can add up to 100,000 members for a given Auto Send campaign, or a total of 100,000 members across campaigns scheduled at the same time by the same person. If you exceed the 100,000 member limit, the Auto Send only sends 100,000. If your audience is greater than 100,000 members total across multiple campaigns to send to, consider staggering the sends in 5-minute intervals.
7. To start the send, select **Start** on the Bulk Send component. The send is complete when the Bulk Send Job’s Status changes to Complete. Sending is complete when the system updates the Status field to Complete. You can view send errors after the Bulk Send is finished