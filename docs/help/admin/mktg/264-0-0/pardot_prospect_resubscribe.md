---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7d6dfeb18368f972356371d85a2f05129381772001f539ada64c1aafb6fd436
title: Enable Prospect Resubscribe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_prospect_resubscribe.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_resubscribe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10b4234389d5643c26e9bdc44ca2e1a81f5e6634352a4bf0a8efaf19d1cceae3
description: To add a prospect resubscribe prompt on all your forms in Account Engagement, customize the messaging in your business unit settings.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Enable Prospect Resubscribe

To add a prospect resubscribe prompt on all your forms in Account Engagement, customize the messaging in your business unit settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100925e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100925e59 ">To enable the prospect resubscribe setting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100925e59 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note To use this feature, [Handlebars Merge Language (HML)](https://help.salesforce.com/s/articleView?id=000380878&type=1&language=en_US) must be enabled for your business unit.

1. Create an email template and apply the default resubscribe layout or add the merge field to an existing template.
2. Open the settings for your business unit.
    - In Account Engagement, click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) and then select **Settings**.
    - In the Lightning app, select **Account Engagement Settings**.
3. Click **Edit** and then **Prospect Resubscribe**.
4. Select **Set an email template to use to resubscribe**, and then choose from the available templates.
5. If needed, customize the resubscribe messaging and link text that appears on the forms.
6. Save your changes.

#### See Also

- [Create an Email Template in Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_create_email_template.htm&release=264.0.0&type=5 "Design email templates that your team can use again and again for any type of email that you send in Account Engagement. Choose from a variety of responsive layouts and then customize the template with your own branding and content.")