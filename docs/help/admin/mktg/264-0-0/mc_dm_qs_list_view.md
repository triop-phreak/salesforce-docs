---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb538ec4af0eff2ffdbe78c80ebf8f56a7c3031fb20dd4ee68a64acf296dc60d
title: Set Up Quick Send from List Views
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_qs_list_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_list_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab73c354c41a631a84ab2d33360d667d609033b5c40505d5f57c7f89914de880
description: To set up Quick Send to List Views, add the Send Quick Send Message custom button to the Contact, Lead, or Person Account List View Search Layout in Lightning App Builder. Users can send up to 75 recipients at once.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Set Up Quick Send from List Views

To set up Quick Send to List Views, add the Send Quick Send Message custom button to the Contact, Lead, or Person Account List View Search Layout in Lightning App Builder. Users can send up to 75 recipients at once.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4265e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4265e38 ">To change search layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4265e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Considerations:

- Quick Send to List Views isn’t supported in Experience Cloud experiences. Search layouts are defined globally. If search layouts are enabled for CRM users, the quick action can’t be hidden for Experience Cloud users.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note Bulk Quick Send also allows users to send to List Views and has a larger audience cap. Consider using Bulk Quick Send instead, especially if you have CRM and Community Distributed Marketing users.
- When sending a Quick Send SMS message, Distributed Marketing uses the phone number defined in the Quick Send from Contact or Lead workflows.
- If you use Shield Platform Encryption, you can use Quick Send from List Views. Make sure that the list view has a non-encrypted field for the first field.

1. In Salesforce, from Setup, select **Object Manager**.
2. Select the Contact, Lead, or Account object.
3. Select **Search Layouts** for Salesforce Classic.
4. Edit the List View layout.
5. Under Custom Buttons, select **Send Quick Send Message**, and click **Add** to add the button to the Available Buttons.
6. Click **Save**.

#### See Also

- [Set Up Quick Send from Contacts, Leads, and Accounts](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_contacts_leads_accounts.htm&release=264.0.0&type=5 "To set up Quick Send to individuals, add the Quick Send Lightning component in Lightning App Builder or Experience Builder to Contact, Lead, or Account page layouts. You can’t set up Quick Send for business accounts.")
- [Set Up Quick Send from Cases](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_setup_case.htm&release=264.0.0&type=5 "To set up Quick Send from a case, add the MCDM Quick Send Message Lightning component to the Case page layout in the Lightning App Builder or Experience Builder to a Case.")
- [Set Up Quick Send from Quick Send Message Records](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_setup_message_record.htm&release=264.0.0&type=5 "To set up Quick Send from a Quick Send Message Record, add the MCDM Quick Send Audience component to the Quick Send Message page layout in the Lightning App Builder or Experience Builder. When enabled, users can search for, select, and send a single contact, lead, or person account without leaving the message.")
- [Set Up Quick Send from Opportunity Records](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_setup_qs_opportunity_record.htm&release=264.0.0&type=5 "To set up Quick Send to Opportunity Records, add the Send Quick Send Email custom button to the Contact, Lead, or Person Account List View Search Layout in Lightning App Builder. Quick Send to Opportunity Records isn’t supported in Experience Cloud.")