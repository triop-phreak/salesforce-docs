---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34606a52bfcb0c59244ff1687d7e2f5e94ec89906ef49daab0586a1c728fbd6a
title: Create Contacts and Add Them to a Campaign with the Data Import Wizard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_import_contacts_new.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_import_contacts_new.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e060a2cc58510d0cd450f0440c63702053ca47aa69ebc2f34a795ced92cc21d
description: With a single import file, you can create multiple contacts at once and make them members of a campaign.
products:
  - Sales Cloud
release: "264"
---
# Create Contacts and Add Them to a Campaign with the Data Import Wizard

With a single import file, you can create multiple contacts at once and make them members of a campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29639e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29639e75 ">To create contacts that you own and add them to a campaign via the Data Import
              Wizard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29639e75 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in User Detail</p>
              <p>AND</p>
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Read on contacts</p>
              <p>AND</p>
              <p>Edit on accounts and campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Import Personal Contacts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29639e75 ">To create contacts owned by others and add them to a campaign via the Data
              Import Wizard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29639e75 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in User Detail</p>
              <p>AND</p>
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Read on contacts</p>
              <p>AND</p>
              <p>Edit on accounts, contacts, and campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that your import file is in CSV format and contains values for these fields.

- Account: Account Name
- Contact: Email
- Contact: Last Name
- Contact: First Name
- Campaign Member: Campaign ID
- Campaign Member: Status

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_tip.png)

Tip To obtain values that are already in your org, run reports and then export the report data.

These steps describe one recommended method of importing data. You can import data into Salesforce fields that aren’t listed here. You can also customize your import by using other options that appear in the Data Import Wizard.

1. From the campaign detail page, select **Manage Members** | **Add Members - Import File**.
    
    The Data Import Wizard appears.
2. Select **Accounts and Contacts**, then select **Add new and update existing records**.
3. Set Match Contact by to **Email**.
4. Set Match Account by to **Account Name and Account Site**.
5. Select Assign contacts to campaigns.
6. Select the CSV file that contains your import data, and click **Next**.
7. Map column headers from your CSV file to these fields.
    
    - Account: Account Name
    - Contact: Email
    - Contact: Last Name
    - Contact: First Name
    - Campaign Member: Campaign ID
    - Campaign Member: Status
8. Click **Next**.
9. Review the import settings, and then click **Start Import**.

When we finish importing your data, we notify you by email. Review the results and resolve any errors that occurred. A separate email notifies you of campaign member job results.