---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32c7478eb051a37d78d1ec8e2749358154f392ca4364acce25eddaa1a96ca1cf
title: Create a Person Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_create_person_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_person_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 353be94e653147dbb94a39c3fdfdb4095b28c62a504fd9117db613ff21ecb08b
description: Before you set up a care program enrollee record, create a person account record.
products:
  - Life Sciences
release: "264"
---
# Create a Person Account

Before you set up a care program enrollee record, create a person account record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d197222e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197222e66 ">To create a person account:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197222e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Starter permission set OR Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you create a person account:

- Enable Person Accounts.
- In the Person Account page layout, add Birthdate to the page, and click **Save As**.

1. From the App Launcher, find and select **Accounts**.
2. Click **New**.
3. Select **Person Account**, and click **Next**.
4. Enter the last name.
5. Enter the birth date. To use Financial Assistance Program, the patient must be 18 years or above.
6. Enter the billing state. To use Financial Assistance Program, the state must be Arizona or Texas.
7. Enter the billing country. To use Financial Assistance Program, the country must be US.
8. Save the details.

#### See Also

- [_Salesforce Help_: Enable Person Accounts for Use in Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_enable_person_account.htm&type=5&language=en_US)