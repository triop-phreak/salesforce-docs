---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 379e2cc968b588211decd66af993e582be693009658f13278325b5f9018e7852
title: Submit a Transfer Funds to Own Account Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_submit_a_transfer_funds_to_own_account_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_submit_a_transfer_funds_to_own_account_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97d463c37dc789898ef9dc2473fe62519dc1d6a40c0a58e1259faf9f2883fc3b
description: Your service agents can capture and submit a Transfer Funds to Own Account request through the Transfer Funds to Own Account Omniscript. A case is then created in Salesforce.
products:
  - Financial Services
release: "264"
---
# Submit a Transfer Funds to Own Account Request

Your service agents can capture and submit a Transfer Funds to Own Account request through the Transfer Funds to Own Account Omniscript. A case is then created in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d338101e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d338101e69 ">To set up the Transfer Funds to Own Account service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d338101e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. On the customer’s Person Account record page, in action launcher, select the action for raising a transfer of funds request.
2. Select a source and a destination account.
    
    To check the account balance in the source account, click View Balance.
3. Enter the amount to be transferred.
4. Select a transfer schedule.
    
    You can schedule either a one-time transfer or a recurring transfer. You can select One-time transfer for single transfers with a specific date, and Recurring transfer when you need to set up transfers with a recurring schedule. Within Recurring transfer, select Duration for transfers with a fixed end date and Installment for recurring transfers at regular intervals without a fixed end date.
5. Review the fund transfer details and submit the request.

A case is created in Salesforce for the submitted request to transfer funds between accounts.