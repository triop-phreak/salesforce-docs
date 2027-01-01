---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32deed3ab2bea9bb03e5fbbfe6845fb2147de0e6506f85a58b6f3d4308544b12
title: Create a Multi-Fund Transaction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_create_a_multi_fund_transaction.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_multi_fund_transaction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f0fcbde4dc019c0eef3b1fbc0f761bdb34198404d88b8c8f47b8842bcc301a2
description: To add or transfer money to a fund, create a fund transaction.
products:
  - Consumer Goods
release: "264"
---
# Create a Multi-Fund Transaction

To add or transfer money to a fund, create a fund transaction.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98519e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98519e66 ">To create a multi-fund transaction:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98519e66 ">CGCloud Finance Manager, TPM Finance Manager,or TPM Finance User for Drawback and
              Transfer record types</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Multi-Fund Transactions**.
2. Click **New**.
3. Select the required template, and then click **Select**.
    
    The transaction type of the fund transaction depends on the template.
4. Select a date for the transaction that’s within the validity period of the target and source funds that you plan to link to the transaction.
5. Select the status of the fund.
6. If you selected a template with the transaction type Transfer, select a source fund. If you selected a template with the transaction type Drawback, select a target fund.
7. Save your changes,
8. Click **Related**, and then click **Link Funds**.
    
    Depending on the transaction type of the fund, add the target or source funds.
9. To filter the list of funds, select a fund type.
10. To link a fund to the transaction, enter the amount for the fund.
11. Click **Link Funds.**
    
    If the transaction type is Initial, Transfer, or Adjustment, the linked funds are target funds. If the transaction type is Drawback, the linked funds are source funds.
    
    The total amount of all the linked funds is shown in the Amount field under Details. Depending on the transaction type, the amount added for an individual fund is shown in the fund’s Credit Summary or Debit Summary. Depending on the status of the transaction, the amount appears as either Pending or Approved.