---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 883f32ed2f45fcbf79f81dabe0691e356c62c7ec5740958d8eaa3e7d0925dde3
title: Create a Fund
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_create_a_fund.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_fund.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 666dde95dbd084da3b737c80084253293b1d2680fc0f320a61b9cb2f8200c3eb
description: Use a fund template to create a fund. Depending on whether a template is anchored to customer or customer products, create the associated fund for a customer or a customer-product combination.
products:
  - Consumer Goods
release: "264"
---
# Create a Fund

Use a fund template to create a fund. Depending on whether a template is anchored to customer or customer products, create the associated fund for a customer or a customer-product combination.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16625e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16625e66 ">To create a fund:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16625e66 ">CGCloud Finance
              Manager or TPM Finance Manager</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Funds**.
2. Click **New**.
3. Select an active fund template from the list and then click **Select**.
4. For **Actual RBF**, select the KPI definitions that determine the actual value of rate-based funds.
5. Enter the description for the fund.
6. Select the status of the fund.
7. Select the dates within which the fund is valid.
8. Select the customer related to the fund.
9. If you selected Customer Product as the anchor type for the template used, select a product.
    
    If the product-level is Category in the template, select a category-level product. If the product-level is Brand in the template, select a brand-level product. In the hierarchy grid of a fund, the products are displayed according to the level of the anchored products.
10. Save your changes.

#### See Also

- [Create a Fund Template](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_fund_template.htm&release=264.0.0&type=5 "Fund templates determine whether the funds are anchored to a customer or customer-product combination.")