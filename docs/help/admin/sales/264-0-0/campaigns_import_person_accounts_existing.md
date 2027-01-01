---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cfbb8129176b1fc79834df778a18ea8c79c3747b61ba18ac1fb14c298d92241
title: Add Existing Person Accounts to a Campaign with the Data Import Wizard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_import_person_accounts_existing.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_import_person_accounts_existing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a841d09e901e7c5610ea7cf11be4c3918b6805a1273f3b78c84f9b8381d61448
description: To add multiple person accounts as members of a campaign, launch the Data Import Wizard from the campaign detail page.
products:
  - Sales Cloud
release: "264"
---
# Add Existing Person Accounts to a Campaign with the Data Import Wizard

To add multiple person accounts as members of a campaign, launch the Data Import Wizard from the campaign detail page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75535e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75535e75 ">To add person accounts that you own to a campaign via the Data Import Wizard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75535e75 ">
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Edit on accounts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Import Personal
                Contacts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75535e75 ">To add person accounts owned by others to a campaign via the Data Import
              Wizard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75535e75 ">
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Edit on accounts and
                contacts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that your import file is in CSV format and contains values for these fields.

- Salesforce ID of the contact associated with the person account
- Email

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_tip.png)

Tip To obtain Salesforce IDs or other values from your org, run reports and then export the report data.

These steps describe one recommended method of importing data. You can import data into Salesforce fields that aren’t listed here. You can also customize your import by using other options that appear in the Data Import Wizard.

1. From the campaign detail page, select **Manage Members** | **Add Members - Import File**.
    
    The Data Import Wizard appears.
2. Select **Person Accounts**, then select **Update existing records**.
3. For Match Lead by, select **Salesforce.com ID**.
4. Select **Assign person accounts to campaigns.**
5. Select the CSV file that contains your import data, and click **Next**.
6. Map column headers from your CSV file to these fields.
    
    - Salesforce ID of the contact associated with the person account
    - Email
7. Click **Next**.
8. Review the import settings, and then click **Start Import**.

When we finish importing your data, we notify you by email. Review the results and resolve any errors that occurred.