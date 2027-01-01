---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd21f2041f04b5f988bcb25a2b97dffcbb3c042902b23bfaa674f144b7866979
title: Add the Send to Account Engagement Button to Person Account Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_person_account_send_to_pardot.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_person_account_send_to_pardot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b90c0b807de83191399d214148fd23dc7e6aa1510e9ba9af1c2da63fdf480bc
description: The Send to Account Engagement button makes it easy to sync person account records with Account Engagement prospects. After the custom button is created, add it to account page layouts in Salesforce.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add the Send to Account Engagement Button to Person Account Records

The Send to Account Engagement button makes it easy to sync person account records with Account Engagement prospects. After the custom button is created, add it to account page layouts in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84442e47">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84442e47 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84442e47 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

1. Open an account page layout for editing.
2. In the editor, find the button to add.
    
    - In Lightning Experience, open the Mobile & Lightning Actions section.
    - In Salesforce Classic, open the Buttons section.
3. Drag the **Send to Account Engagement** button into the corresponding section of the page.
    
    Use the Mobile & Lightning Actions in Lightning Experience and Custom Buttons box in Salesforce Classic.
4. Save your work.

#### See Also

- [Enable Person Account Syncing](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_person_accounts_enable.htm&release=264.0.0&type=5 "To sync prospects to person accounts instead of leads, enable a setting on the Salesforce connector.")
- [Create a Person Account](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_person_account_reverse_syncing_enable.htm&release=264.0.0&type=5 "If you don’t use leads in Salesforce, or if you want to sync prospects to person accounts instead of leads, set up a person account.")
- [Add Account Engagement Data to Person Account Layouts](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_person_add_to_layouts.htm&release=264.0.0&type=5 "To use person accounts with Account Engagement, add a few components to your person account page layouts.")
- [Create the Send Account Engagement Email Button for Person Accounts](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_person_account_add_send_email.htm&release=264.0.0&type=5 "The Send Account Engagement Email button makes it easy to email prospects from Salesforce. Create the custom button, and then add it to account page layouts. Don’t add this button if your layout already has the Send Engage Email button.")