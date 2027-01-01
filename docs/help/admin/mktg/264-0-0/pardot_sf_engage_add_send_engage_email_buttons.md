---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23e4019b7f35ecdd322c95a7e5e4d9c94d48bb2c78ff8636db5e0f70bbb154dc
title: Add Send Engage Email Button
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_engage_add_send_engage_email_buttons.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_engage_add_send_engage_email_buttons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d94cfcedc057a9d2fbec4ce0ef76ba034ce49b777d2f7a962d4c1a68083d2041
description: With campaigns in Sales Emails and Alerts (Engage Campaigns), users can send emails to leads, contacts, and campaign members. To use this feature, add the Send Engage Email button to your lead, contact, opportunity, and account search layouts and detail pages. You can also add the button to your campaign detail pages.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add Send Engage Email Button

With campaigns in Sales Emails and Alerts (Engage Campaigns), users can send emails to leads, contacts, and campaign members. To use this feature, add the Send Engage Email button to your lead, contact, opportunity, and account search layouts and detail pages. You can also add the button to your campaign detail pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28140e39">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28140e39 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28140e39 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note

- Salesforce Engage is now known as Sales Emails and Alerts. You can expect to see the previous name in a few places until we replace it, including in the app itself.
- Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note If the Send Pardot Email button is on your page layout, remove it before adding the Send Engage Email button.

1. Add the Send Engage Email button to the lead, contact, campaign, opportunity, and account search layouts and detail pages. See [Create and Edit Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcreate.htm&language=en_US) . To add the button to Lightning Experience, drag it to the Salesforce Mobile and Lightning Experience Actions section.
2. Add the Send Engage Email button to the contacts related list on an account page layout.
    1. Edit the account page layout assigned to Sales Emails and Alerts users.
    2. Select **Related Lists**, and click the wrench icon in the Contacts section.
    3. Expand the Buttons section.
    4. From the Available Buttons list, click **Send Engage Emails**, and then click **Add**.