---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cba9316e9c3df08fbc524048d7961e5b59ceb7b52351b93194a116827b20d8dc
title: Enable the TPM Promotions Lightning Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_enable_tpm_promotions_flexipage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_enable_tpm_promotions_flexipage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87dfd29ee8df9e72727aef54a0d5a21c54ebf53cee39adbfbc50c1d6ccdbd34c
description: Follow these steps to set up and enable the Promotions Lightning page.
products:
  - Consumer Goods
release: "264"
---
# Enable the TPM Promotions Lightning Page

Follow these steps to set up and enable the Promotions Lightning page.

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
      </table>

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder.**
2. To open the page details, select **Promotion Record Page**.
3. On the Lightning Page Detail section, click **Clone**.
4. On the Lightning App Builder page, click **Save**.
5. On the Page Saved dialog box, click **Activate**.
6. On the Activation wizard of the Promotion Record Page, select **App, Record Type, and Profile**, and then click **Assign to Apps, Record Types, and Profiles**.
7. From the list of apps on Select Apps, select the **Trade Promotion Management** app, and then click **Next**.
8. On the Select Form Factor page, click **Next**.
9. On the Selected Record Types page, select a Promotion record type, and then click **Next**.
10. From the list of user profiles, select the **CGCloud\_User\_Profile\_Standard**, **CGCloud\_Batch\_User**, and **System Administrator** user profiles, and then click **Next**.
11. On the Review Assignments list, review the assignments, and then save your changes.

- **[View Claims](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_view_payments.htm&release=264.0.0&type=5)**  
    Manually assign the custom Lightning Record Page for the Claim, Fund, or Multi-Fund Transaction object to an app, record type, and profile using Lightning App Builder, since this assignment isn't packaged.
- **[View Funds](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_view_funds.htm&release=264.0.0&type=5)**  
    During manual deployment, the system creates the Fund Three Column Lightning, Fund Three Column Lightning, and the Fund Default Two Column Lightning record pages for Funds.
- **[View Multi-Fund Transactions](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_view_multi_fund_transactions.htm&release=264.0.0&type=5)**  
    Perform these steps to view multi-fund transactions.