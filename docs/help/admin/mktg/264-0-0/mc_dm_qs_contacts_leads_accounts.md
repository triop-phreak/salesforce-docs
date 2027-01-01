---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81aee3788520cb12e66da6ff2310ca04203865f58aa43a99d191a091782eed5c
title: Set Up Quick Send from Contacts, Leads, and Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_qs_contacts_leads_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_contacts_leads_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f99ef8a800193d8a9c824e96fc73eb55e8d474dac8bafb1fa6e42d8da06327e7
description: To set up Quick Send to individuals, add the Quick Send Lightning component in Lightning App Builder or Experience Builder to Contact, Lead, or Account page layouts. You can’t set up Quick Send for business accounts.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Set Up Quick Send from Contacts, Leads, and Accounts

To set up Quick Send to individuals, add the Quick Send Lightning component in Lightning App Builder or Experience Builder to Contact, Lead, or Account page layouts. You can’t set up Quick Send for business accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30240e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30240e38 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30240e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce Setup, enter Lightning App Builder in the Quick Find box, and select **Lightning App Builder**.
2. Click **New**.
    
    You can also modify an existing page instead of creating one.
3. Click **Record Page**.
4. Click **Next**.
5. Create a label, for example, Contact\_Quick\_Send.
6. Select the Contact, Lead, or Account object, and click **Next**.
7. Select **Choose Page Template** and select a template, or select **Clone Salesforce Default Page** and select a view.
8. Click **Finish**.
9. Drag the component **MCDM Quick Send Message** onto the page.
10. To modify the phone number used for SMS messages, enter the API name of the field that Distributed Marketing uses as the phone number for SMS sends.
    1. For Quick Send workflows, modify the Mobile Number API Name.
    2. For Campaign workflows, modify the Mobile Number API Name for Contact or Mobile Number API Name for Lead sections.
11. Save your changes.
12. Activate the page.
13. Assign a default page setting.

#### See Also

- [Set Up Quick Send from List Views](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_list_view.htm&release=264.0.0&type=5 "To set up Quick Send to List Views, add the Send Quick Send Message custom button to the Contact, Lead, or Person Account List View Search Layout in Lightning App Builder. Users can send up to 75 recipients at once.")
- [Set Up Quick Send from Cases](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_setup_case.htm&release=264.0.0&type=5 "To set up Quick Send from a case, add the MCDM Quick Send Message Lightning component to the Case page layout in the Lightning App Builder or Experience Builder to a Case.")
- [Set Up Quick Send from Quick Send Message Records](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_setup_message_record.htm&release=264.0.0&type=5 "To set up Quick Send from a Quick Send Message Record, add the MCDM Quick Send Audience component to the Quick Send Message page layout in the Lightning App Builder or Experience Builder. When enabled, users can search for, select, and send a single contact, lead, or person account without leaving the message.")
- [Set Up Quick Send from Opportunity Records](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_setup_qs_opportunity_record.htm&release=264.0.0&type=5 "To set up Quick Send to Opportunity Records, add the Send Quick Send Email custom button to the Contact, Lead, or Person Account List View Search Layout in Lightning App Builder. Quick Send to Opportunity Records isn’t supported in Experience Cloud.")