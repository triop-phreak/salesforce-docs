---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a846fce17fcbfbcd781960c03293248bbf499b29cd9a106e8e13e53fbae1e1eb
title: Create a Rate-Based Fund
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_create_rate_based_funding.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_rate_based_funding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4b6358e97626bac84aee123efa93ece13a4425e4c4d7fa0947cec4d7dfdcc09
description: A rate-based fund (RBF) is a flexible amount that is allocated to an account based on the volume or revenue planned for the customer.
products:
  - Consumer Goods
release: "264"
---
# Create a Rate-Based Fund

A rate-based fund (RBF) is a flexible amount that is allocated to an account based on the volume or revenue planned for the customer.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62598e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62598e66 ">To create a rate-based fund:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62598e66 ">CGCloud Finance
              Manager or TPM RBF Manager</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rate-based Fundings**.
2. Click **New**.
3. Select an active RBF template and then click **Select**.
4. Enter a description for the fund.
5. Select the status.
6. To indicate whether a child RBF can be overridden after the value was distributed from a parent, select **Manually Override**.
7. Select the dates within which the RBF is valid.
8. Select a customer to whom the RBF is anchored.
9. For Fund Anchor, select one of the following options:
    - If the RBF is anchored to the planning account, select **Planning\_Level**.
    - If the RBF is anchored to another account that’s at a higher level in the hierarchy, such as national or regional level, select **RBF\_Anchor**.
10. Save your changes.
    
    The Spend Planning tab shows all the products that are added to the account’s product list.
11. To select the product categories on which the RBF is based, perform these steps:
    1. Click **Products**.
    2. Click **New**.
    3. Search and select the required product categories.
    4. Save your changes.
    5. To see the product categories added, click **Spend Planning**, and refresh the page.
12. On the RBF hierarchy grid, enter the values for either individual products, product groups, or all products.
    
    The values you enter are saved. You can edit an RBF record to update these values unless the RBF’s status is Processing, Processed, Approved, or Ready to Approve. When you edit the RBF, the system saves these changes as RBF Product records and uses these records to populate the RBF hierarchy grid with the latest values. RBF Product records are applied sequentially based on their edit times, from earliest to latest.
    
    If you create or update RBF records via an API, make sure that each manual input has a unique `Edit_Time__c` value. If two manual inputs share the same `Edit_Time__c` value, TPM shows an error.

#### See Also

- [Create a Rate-Based Fund Template](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_an_rbf_template.htm&release=264.0.0&type=5 "A rate-based fund (RBF) template is the blueprint to create a rate-based fund, and determines the fund type of the associated RBF.")