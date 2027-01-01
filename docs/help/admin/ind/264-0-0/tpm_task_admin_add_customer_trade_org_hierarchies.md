---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fdef8b6297ee06478de580134b316ead4b56edfa99f0ae7d602192956c6e805
title: Assign a Parent to a Customer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_admin_add_customer_trade_org_hierarchies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_add_customer_trade_org_hierarchies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4d44299dbc2b3e2ec00efa8932e65b260b211089b03b205fe1b58d4c554713b
description: Manually assign a parent customer to a customer, and set how long the relationship is valid, to build your customer hierarchy.
products:
  - Consumer Goods
release: "264"
---
# Assign a Parent to a Customer

Manually assign a parent customer to a customer, and set how long the relationship is valid, to build your customer hierarchy.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97806e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97806e66 ">To assign a parent to a customer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97806e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Generally, the customer hierarchy information is fetched from an ERP system, but you can manually define a parent customer for a customer. Alternatively, you can run a batch process to assign a parent to a customer.

A customer hierarchy is valid for a period.

1. From the App Launcher, find and select **Accounts**, and then select a record.
2. In the Customer Trade Org Hierarchies related list, click **New**.
3. Select the parent and child customers.
4. Enter the validity period for the hierarchy, and then save your changes.
    
    You can view the customer hierarchy by clicking the View Account Hierarchy button on the customer record page.