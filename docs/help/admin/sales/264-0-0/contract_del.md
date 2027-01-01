---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8caec254db9254b7f93f9313786239fa716422610b077b5c482d1e5ff7c057f9
title: Delete Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/contract_del.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.contract_del.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e81fc15fadbf3e3a60d94b4c287010de04c21b9f803ba539637cd67b289599ff
description: To keep your data up-to-date, delete contracts that are no longer valid.
products:
  - Sales Cloud
release: "264"
---
# Delete Contracts

To keep your data up-to-date, delete contracts that are no longer valid.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17779e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17779e82 ">To delete inactivated contracts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17779e82 ">
              <p>Delete on contracts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read on
                accounts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17779e82 ">To delete activated contracts (Salesforce admins only):</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17779e82 ">
              <p>Delete Activated Contracts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read on
                accounts</p>
            </td>

          </tr>
        </tbody>
      </table>

You delete a contract on the contracts list view or a contract’s detail page.

When you delete a contract:

- It’s moved to the Recycle Bin.
- All related orders, notes, attachments, events, tasks, history, and approval requests are deleted. (Associated accounts aren’t deleted.) If you restore the contract, the related items are restored.