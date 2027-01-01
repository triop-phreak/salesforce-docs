---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dd60d50992842f9694687782481004e3a80a5c9a9bd8cd0787b3560b3fb6cbb
title: Enable Connection Finder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/partner_survey_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.partner_survey_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b8030faaaf7c547b1994d56fc7bcc38a0ce8534ee9b7cb16bc67bfa7f23fad6
description: Connection Finder lets you connect with businesses that use Salesforce so you can share data with them. From Salesforce to Salesforce Connection Finder in Setup, you can enable it.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Enable Connection Finder

Connection Finder lets you connect with businesses that use Salesforce so you can share data with them. From Salesforce to Salesforce Connection Finder in Setup, you can enable it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127098e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127098e73 ">To enable Connection Finder and edit settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127098e73 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Salesforce to Salesforce is scheduled for retirement as of Spring ’27. See [Salesforce to Salesforce Retirement](https://help.salesforce.com/s/articleView?id=005103355&type=1&language=en_US).

1. From Setup, enter Connection Finder in the Quick Find box, then select **Salesforce to Salesforce Connection Finder**.
2. Click **Edit**.
3. Select Enabled.
4. Click **Save**. The connection finder settings are now available to configure. Additionally, the default email template and required related fields are created and available for use.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note Disabling Connection Finder inactivates outstanding surveys and removes the Connection Finder button.
5. From Setup, enter Connection Finder in the Quick Find box, then select **Salesforce to Salesforce Connection Finder**.
6. Click **Edit**.
7. Select an email template. The default connection finder template is automatically selected. You can also create custom email templates for your survey. Custom email templates must contain the survey URL. `{!Contact.PartnerSurveyURL}` is available as a contact merge field when creating templates.
8. Optionally, select a logo using the lookup. You must first upload your logo to the Documents tab and mark it as Externally Available Image. Salesforce recommends adding a branded logo, as it appears at the top of the survey page. If no logo is selected, the logo portion of the survey page remains blank.
9. Add the Connection Finder button to the contacts list view by customizing the search layout. Add the button to the contact detail page by customizing the contacts page layout.
10. Add the Uses Salesforce field to the contacts page layout.
11. Add the Salesforce Customer field to the account page layout.

#### See Also

- [Connect with Your Business Partners using Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.partner_survey_setup.htm&release=264.0.0&type=5 "Using Connection Finder, you can find out which business partners use Salesforce. Then, you can invite them to connect with you to share data using Salesforce to Salesforce. From the Connections tab, you can manage your Salesforce to Salesforce connections and connection templates.")