---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 630eea94751a312551664998803b6254ddc4b715393e2fc1bbaae654cf82d379
title: Set Up Quick Send from Quick Send Message Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_qs_setup_message_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_setup_message_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e02c5805afd3ee623e74b3259b0b6cf67d932277af2393c3de37b8caa6ef54f2
description: To set up Quick Send from a Quick Send Message Record, add the MCDM Quick Send Audience component to the Quick Send Message page layout in the Lightning App Builder or Experience Builder. When enabled, users can search for, select, and send a single contact, lead, or person account without leaving the message.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Set Up Quick Send from Quick Send Message Records

To set up Quick Send from a Quick Send Message Record, add the MCDM Quick Send Audience component to the Quick Send Message page layout in the Lightning App Builder or Experience Builder. When enabled, users can search for, select, and send a single contact, lead, or person account without leaving the message.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9892e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9892e38 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9892e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, navigate to Setup.
2. In Salesforce Setup, type Lightning App Builder in the Quick Find box and click **Lightning App Builder**.
3. Click **New**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note You can modify an existing page instead of creating one.

1. Click **Record Page**.
2. Click **Next**.
3. Create a label, for example, Distributed\_Marketing\_Case.
4. Select **Quick Send Message** as the object.
5. Click **Next**.
6. Select **Choose Page Template** and select a template, or select **Clone Salesforce Default Page** and select a view.
7. Click **Finish**.
8. Drag the MCDM Quick Send Audience component onto the page layout.
9. Save your changes.
10. Activate the page.
11. Assign a default page setting.

- **[Bulk Quick Send from Quick Send Message Records](https://help.salesforce.com/s/articleView?id=mktg.set_up_bulk_quick_send_from_quick_send_message_records.htm&release=264.0.0&type=5)**  
    Allow Marketing Cloud Engagement Distributed Marketing business users to send a single, personalized quick send message to up to 100,000 contacts, leads, or person accounts at once from any Quick Send message record. When enabled, users can send to a single custom or standard Salesforce list view that contains from 1 through 100,000 results.
- **[Quick Send Message Default Values](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_message_default_values.htm&release=264.0.0&type=5)**  
    Default personalizations allow users to streamline their Distributed Marketing experience by creating default customizations for Quick Send messages. You can modify these customizations for individual recipients before sending through any of the Quick Send workflows you can access.

#### See Also

- [Set Up Quick Send from Contacts, Leads, and Accounts](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_contacts_leads_accounts.htm&release=264.0.0&type=5 "To set up Quick Send to individuals, add the Quick Send Lightning component in Lightning App Builder or Experience Builder to Contact, Lead, or Account page layouts. You can’t set up Quick Send for business accounts.")
- [Set Up Quick Send from List Views](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_list_view.htm&release=264.0.0&type=5 "To set up Quick Send to List Views, add the Send Quick Send Message custom button to the Contact, Lead, or Person Account List View Search Layout in Lightning App Builder. Users can send up to 75 recipients at once.")
- [Set Up Quick Send from Cases](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_setup_case.htm&release=264.0.0&type=5 "To set up Quick Send from a case, add the MCDM Quick Send Message Lightning component to the Case page layout in the Lightning App Builder or Experience Builder to a Case.")
- [Set Up Quick Send from Opportunity Records](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_setup_qs_opportunity_record.htm&release=264.0.0&type=5 "To set up Quick Send to Opportunity Records, add the Send Quick Send Email custom button to the Contact, Lead, or Person Account List View Search Layout in Lightning App Builder. Quick Send to Opportunity Records isn’t supported in Experience Cloud.")