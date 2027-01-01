---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a319911595d26d8d1d981c5447fa64703cb7c5cadad3749e96a951e54e91b8f
title: Bulk Quick Send from Quick Send Message Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/set_up_bulk_quick_send_from_quick_send_message_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.set_up_bulk_quick_send_from_quick_send_message_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68de00b60ebf0272684225f91c107c66e3a2482533ac763293d0260ec783bafd
description: Allow Marketing Cloud Engagement Distributed Marketing business users to send a single, personalized quick send message to up to 100,000 contacts, leads, or person accounts at once from any Quick Send message record. When enabled, users can send to a single custom or standard Salesforce list view that contains from 1 through 100,000 results.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Bulk Quick Send from Quick Send Message Records

Allow Marketing Cloud Engagement Distributed Marketing business users to send a single, personalized quick send message to up to 100,000 contacts, leads, or person accounts at once from any Quick Send message record. When enabled, users can send to a single custom or standard Salesforce list view that contains from 1 through 100,000 results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19867e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19867e38 ">To manage permission set assignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19867e38 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

When enabling Bulk Quick Send, keep these considerations in mind:

- Access to Bulk Quick Sends is granted using a custom permission set: DM Bulk Send.
- Bulk Quick Sends don’t support Distributed Marketing manual approval workflow settings. However, restricted words are supported.
- Business users can preview content for the first 100 recipients in the list view, regardless of total audience size.
- Modifications made using Distributed Marketing content blocks apply to all recipients. Per-individual modifications by business users aren’t supported.
- Custom Personalization Interactions aren’t supported. However, external entry source data is supported.
- Users can send to person accounts using Contact list views but not Account list views.
- If the user who prepares the send is different from the user who starts the send, the User ID stored in the Marketing Cloud Engagement event data extension (sfUserId) is the user who prepares the send.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note Configure the MDCM Quick Send Audience component to make this workflow visible to users. See [Set Up Quick Send from Quick Send Message Records](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_setup_message_record.htm&release=264.0.0&type=5 "To set up Quick Send from a Quick Send Message Record, add the MCDM Quick Send Audience component to the Quick Send Message page layout in the Lightning App Builder or Experience Builder. When enabled, users can search for, select, and send a single contact, lead, or person account without leaving the message.").

1. In Salesforce, navigate to Setup.
2. In Salesforce Setup, type Permission Sets in the Quick Find box, and click **Permission Sets**.
3. Click **DM Bulk Send**.
4. Click **Manage Assignments**.
5. Assign the permissions set to your Distributed Marketing business users. Users can now access to the Bulk tab in the MCDM Quick Send Audience component.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note If your organization uses the Collaborative Campaigns (Auto Send) feature, you can add up to 100,000 members for a given Auto Send campaign, or a total of 100,000 members across campaigns scheduled at the same time by the same person. If you exceed the 100,000 member limit, the Auto Send only sends 100,000. If your audience is greater than 100,000 members total across multiple campaigns to send to, consider staggering the sends in 5-minute intervals.