---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 330bfa5ab91c521d7d1b343359fbd6ebd986886660a49d4ac6b813a9bff7e396
title: Add Person Accounts with the Data Import Wizard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/importing_person_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.importing_person_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94572c1f162e2e64978efff16596b3b691b64b309ec79fd7ae9f5e63a55f4cf3
description: To add person accounts to your Salesforce org, launch the Data Import Wizard from the accounts home page.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Add Person Accounts with the Data Import Wizard

To add person accounts to your Salesforce org, launch the Data Import Wizard from the accounts home page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Data Import Wizard available in both Salesforce Classic and Lightning
              Experience</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Data Import Wizard available in <strong>All</strong> Editions except Database.com</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Person accounts available in: both Salesforce Classic and Lightning
                Experience</p>
              <p style="margin-bottom:0;">Person accounts available in <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
            </td>
          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32991e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32991e60 ">To create person accounts that you own via the Data Import Wizard:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32991e60 ">
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Edit on accounts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Import Personal
                Contacts</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32991e60 ">To create person accounts owned by others via the Data Import Wizard:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32991e60 ">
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

- First Name
- Last Name
- Email
- Phone

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip To obtain Salesforce IDs or other values from your org, run reports and then export the report data.

These steps describe one recommended method of importing data. You can import data into Salesforce fields that aren’t listed here. You can also customize your import by using other options that appear in the Data Import Wizard.

1. From the accounts home page, click **Import Person Accounts**.
    
    The Data Import Wizard appears.
2. Select **Person Accounts**, then select **Add new and update existing records**.
3. Set Match Account by to **Email**.
4. Select the CSV file that contains your import data, and click **Next**.
5. Map column headers from your CSV file to these fields.
    
    - First Name
    - Last Name
    - Email
    - Phone
6. Click **Next**.
7. Review the import settings, and then click **Start Import**.

When we finish importing your data, we notify you by email. Review the results and resolve any errors that occurred.