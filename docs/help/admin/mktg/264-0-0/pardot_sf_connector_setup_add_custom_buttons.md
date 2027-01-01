---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fa39695369be842344dfdcfd023d80ff69eb257c615c55a9a96d8aacc49a32e
title: Add Custom Buttons to Salesforce Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_add_custom_buttons.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_add_custom_buttons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 794837b4750d29c6be2ef431d912e18ed3acf401061fdcee96ed326b545e1ec0
description: "You can add two custom actions to lead and contact pages: Send to Account Engagement and Send Account Engagement Email. To sync Salesforce leads or contacts with prospects in Account Engagement, use the Send to Account Engagement button. By using the Send Account Engagement Email button, Salesforce users who are assigned the Account Engagement permission set can send a tracked email from Salesforce."
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add Custom Buttons to Salesforce Page Layouts

You can add two custom actions to lead and contact pages: Send to Account Engagement and Send Account Engagement Email. To sync Salesforce leads or contacts with prospects in Account Engagement, use the Send to Account Engagement button. By using the Send Account Engagement Email button, Salesforce users who are assigned the Account Engagement permission set can send a tracked email from Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104670e48">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104670e48 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104670e48 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To use the Send to Account Engagement button, a user must be SSO-enabled.

1. Open a lead or contact page layout for editing.
2. In the editor, find the button to add.
    
    - In Lightning Experience, open the Mobile & Lightning Actions section.
    - In Salesforce Classic, open the Buttons section.
3. Drag the **Send to Account Engagement** button and **Send Account Engagement Email** button into the corresponding section of the page.
4. Save your work.

Repeat these steps for each lead and contact page layout.