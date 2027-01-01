---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fdc6ca091a5dc0a36e909b74509988f28d8737424d18030db1657e932497ad9
title: Create a Fund Transaction Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_create_a_fund_transaction_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_fund_transaction_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e18d31166a408d61ff93c1945ffdcfbcb4502ddfa014c3e76aa3efe7060e4dfd
description: A fund transaction template determines the transaction type of the funds that are created by using the template.
products:
  - Consumer Goods
release: "264"
---
# Create a Fund Transaction Template

A fund transaction template determines the transaction type of the funds that are created by using the template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95318e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95318e66 ">To create a fund transaction template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95318e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Fund Transaction Templates**.
2. Click **New**.
3. Enter the name and description for the template.
4. Select **Active**.
5. Select the sales organization of the template.
6. For Sort, enter a number.
    
    When creating a fund transaction, the system shows the transaction templates in the ascending order based on the Sort field value. Templates with empty Sort field values appear first. If two or more templates have the same or empty Sort field value, the system sorts them alphabetically in ascending order based on their description.
7. Select a transaction type.
8. Save your changes.