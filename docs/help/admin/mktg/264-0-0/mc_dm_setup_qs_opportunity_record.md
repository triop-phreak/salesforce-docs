---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea471c6d725758f2a459a61bb27ee6bed154bff8c77d4e64e04d2f7814fb1137
title: Set Up Quick Send from Opportunity Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_setup_qs_opportunity_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_setup_qs_opportunity_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 529c76428e83fa15ed1e574fba059c0e8a0ef1d758ef2fdea514658a9189a48a
description: To set up Quick Send to Opportunity Records, add the Send Quick Send Email custom button to the Contact, Lead, or Person Account List View Search Layout in Lightning App Builder. Quick Send to Opportunity Records isn’t supported in Experience Cloud.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Set Up Quick Send from Opportunity Records

To set up Quick Send to Opportunity Records, add the Send Quick Send Email custom button to the Contact, Lead, or Person Account List View Search Layout in Lightning App Builder. Quick Send to Opportunity Records isn’t supported in Experience Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6159e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6159e38 ">To set up Quick Send from Opportunity Records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6159e38 ">DMAdministrator License permission set and Administrator permission (mcdm_15
              namespace)</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6159e38 ">To create and save Lightning pages in the Lightning App Builder</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6159e38 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6159e38 ">To view Lightning pages in the Lightning App Builder</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6159e38 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, navigate to the App Builder.
2. In the search box, find and select Lightning App Builder.
3. Click **New**.
4. Click **Record Page**.
5. Click **Next**.
6. Create a label. For example, Distributed\_Marketing\_Opportunity.
7. Select **Opportunity** as the object.
8. Click **Next**.
9. Select **Choose Page Template**, and select a template. Or select **Clone Salesforce Default Page**, and select a view.
10. Click **Finish**.
11. Drag the MCDM Quick Send Message component onto the page layout.
12. To modify the phone number used for SMS messages, enter the API name of the field for Distributed Marketing to use.
    1. For Quick Send workflows, modify the Mobile Number API Name.
    2. For Campaign workflows, modify the Mobile Number API Name for Contact or Mobile Number API Name for Lead sections.
13. Save your changes.
14. Activate the page, and assign a default page setting.

#### See Also

- [Set Up Quick Send from Contacts, Leads, and Accounts](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_contacts_leads_accounts.htm&release=264.0.0&type=5 "To set up Quick Send to individuals, add the Quick Send Lightning component in Lightning App Builder or Experience Builder to Contact, Lead, or Account page layouts. You can’t set up Quick Send for business accounts.")
- [Set Up Quick Send from Cases](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_setup_case.htm&release=264.0.0&type=5 "To set up Quick Send from a case, add the MCDM Quick Send Message Lightning component to the Case page layout in the Lightning App Builder or Experience Builder to a Case.")
- [Set Up Quick Send from List Views](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_list_view.htm&release=264.0.0&type=5 "To set up Quick Send to List Views, add the Send Quick Send Message custom button to the Contact, Lead, or Person Account List View Search Layout in Lightning App Builder. Users can send up to 75 recipients at once.")
- [Set Up Quick Send from Quick Send Message Records](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_setup_message_record.htm&release=264.0.0&type=5 "To set up Quick Send from a Quick Send Message Record, add the MCDM Quick Send Audience component to the Quick Send Message page layout in the Lightning App Builder or Experience Builder. When enabled, users can search for, select, and send a single contact, lead, or person account without leaving the message.")