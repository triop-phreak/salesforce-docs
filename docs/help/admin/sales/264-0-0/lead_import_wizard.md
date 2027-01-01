---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c68f24368fdde03efbbe34c34ad7d4ec93f354b1778148a8f7c233a976b4a54
title: Create Leads and Add Them to a Campaign with the Data Import Wizard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lead_import_wizard.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lead_import_wizard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 296c8db77557c043a4d62fabc8b6907521cd09c88716172008edf78bc2a4d0eb
description: To add multiple leads as members of a campaign, launch the Data Import Wizard from the campaign detail page.
products:
  - Sales Cloud
release: "264"
---
# Create Leads and Add Them to a Campaign with the Data Import Wizard

To add multiple leads as members of a campaign, launch the Data Import Wizard from the campaign detail page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49114e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49114e75 ">To create leads and add them to a campaign via the Data Import Wizard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49114e75 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in User Detail</p>
              <p>AND</p>
              <p>Edit on campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Import Leads</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that your import file is in CSV format and contains values for these fields.

- Campaign Member: Campaign ID
- Campaign Member: Status
- Email
- Company
- Last Name
- First Name (optional but recommended)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_tip.png)

Tip To obtain values that are already in your org, run reports and then export the report data.

These steps describe one recommended method of importing data. You can import data into Salesforce fields that aren’t listed here. You can also customize your import by using other options that appear in the Data Import Wizard.

1. From the campaign detail page, select **Manage Members** | **Add Members - Import File**.
    
    The Data Import Wizard appears.
2. Select **Leads**, then select **Add new and update existing records**.
3. Set Match Lead by to **Email**.
4. Select Assign leads to campaigns.
5. Select the CSV file that contains your import data, and click **Next**.
6. Map column headers from your CSV file to these fields.
    
    - Campaign Member: Campaign ID
    - Campaign Member: Status
    - Email
    - Company
    - Last Name
    - First Name (optional but recommended)
7. Click **Next**.
8. Review the import settings, and then click **Start Import**.

When we finish importing your data, we notify you by email. Review the results and resolve any errors that occurred.