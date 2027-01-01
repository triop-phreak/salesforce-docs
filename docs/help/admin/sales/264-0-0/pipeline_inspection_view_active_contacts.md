---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79a8b3a53856c49ccbe68fb7ed358574a873ef7192dd5e90e1b7d6bcffbc19a5
title: View Active Contacts in Pipeline Inspection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_inspection_view_active_contacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_view_active_contacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b83aa2d708bb7fe2b5b832395d04e383e1bd5f34e3b2e3f18a0c52b700389632
description: See how many contacts are actively engaged on each opportunity to identify stakeholder gaps and focus on deals that need more attention. Use this information to ensure you are connected with the right people to move your deals forward.
products:
  - Sales Cloud
release: "264"
---
# View Active Contacts in Pipeline Inspection

See how many contacts are actively engaged on each opportunity to identify stakeholder gaps and focus on deals that need more attention. Use this information to ensure you are connected with the right people to move your deals forward.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Pipeline Inspection.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21600e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21600e56 ">To view the Contacts column:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21600e56 ">Pipeline Inspection User permissions</td>

          </tr>
        </tbody>
      </table>

Monitoring active contacts helps you spot risks, such as deals with low engagement or missing key stakeholders.

The contact count in your list and the details in the side panel may sometimes differ. The Contacts column shows data for 25 opportunities at once and is limited to contacts from the last 30 days or the first 20,000 activities. If a deal has a very high volume of activity, some contacts might not be included in the list's total count. For a complete view without these limits, open the side panel, which retrieves data for a single opportunity at a time and shows all relevant contacts. The side panel remains available even if you haven't added the Contacts column to your display.

1. On the Opportunities tab, click **Pipeline Inspection**.
2. To see how many people have been active on a deal, find the **Contacts** column in the opportunity list.
    
    The count includes contacts who were involved in an activity, such as an email or meeting, within the last 30 days.
    
    If you don't see the Contacts column, click the gear icon, select **Select Fields to Display** and add **Contacts**.
3. To see who those contacts are without leaving your list, hover over the number in the Contacts column.
    
    The hover shows up to three of the most recently active contacts, their titles, and their roles in the deal.
4. To take action or see the engagement history in the last 30 days, click the number in the Contacts column to open the side panel.
5. To see all contacts active in the last 30 days and their last activity details, click the **Contacts** tab.
6. To view the full record of a contact, click the contact's name.
7. To send them a message directly from the panel, click the email icon.
8. To view contacts related to voice-call activities in the Contacts column, ask your admin to set field-level security settings for the Contact field in the Messaging User object.

#### See Also

- [_Salesforce Help:_ Set Up Agentforce Pipeline Management](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&language=en_US)