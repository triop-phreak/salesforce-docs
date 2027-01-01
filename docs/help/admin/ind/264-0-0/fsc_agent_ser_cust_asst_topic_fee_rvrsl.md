---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 600259844f2fc3c933d6aba3d86f4de1485ccffcff966f05d3631e9d2a3af469
title: "Subagent: Fee Reversal Request (Beta)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_topic_fee_rvrsl.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_fee_rvrsl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7191ba0c6fa439a481c9f5592cdf3dcb84a77cb7711ea5e9f9dee9a67cbc137a
description: Reverses fees charged to financial accounts, such as maintenance, overdraft, and service fees. The Fee Reversal Request (beta) subagent retrieves customer account details, displays relevant transactions for selection, and submits the reversal request.
products:
  - Financial Services
release: "264"
---
# Subagent: Fee Reversal Request (Beta)

Reverses fees charged to financial accounts, such as maintenance, overdraft, and service fees. The Fee Reversal Request (beta) subagent retrieves customer account details, displays relevant transactions for selection, and submits the reversal request.

### Required Editions

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_example.png)

Example

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Fee Reversal Request subagent in Banking Service Customer Assistance is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and the applicable terms, such as Non-GA Agentforce, Non-GA Open AI LLM Provider, and Non-GA Credit Consumption in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion. The Non-GA Services are used in conjunction with GA Services which consume paid credits or entitlements (“entitlements”). Any corresponding consumption of entitlements arising from Customer’s use of the Non-GA Services shall not give rise to any refund or credit rights.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110379e82">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110379e82 ">To configure fee reversal request (beta) subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110379e82 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p>Salesforce Foundations Standard permission set</p>
            <p>AND</p>
            <p>Industry Service Excellence </p>
            <p>AND</p>
            <p style="margin-bottom:0;">Omnistudio Admin</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110379e82 ">To use fee reversal request (beta) subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110379e82 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p>Salesforce Foundations Standard permission set</p>
            <p>AND</p>
            <p>Industry Service Excellence </p>
            <p>AND</p>
            <p style="margin-bottom:0;">Omnistudio User</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110379e82 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110379e82 ">Agentforce Service Agent User</td>

        </tr>
      </tbody>
    </table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">FeeReversalRequest</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_topic_config.htm&amp;language=en_US" target="_blank">Get Topic Config</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_for_account.htm&amp;language=en_US" target="_blank">Get Financial Accounts for an Account</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_transactions.htm&amp;language=en_US" target="_blank">Get Financial Account Transactions</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_fee_reversal.htm&amp;language=en_US" target="_blank">Fulfill Fee Reversal</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="fsc_agent_ser_cust_asst_topic_fee_rvrsl__ul_x4w_vsw_rfc"><!-- --></a>
              <ul id="fsc_agent_ser_cust_asst_topic_fee_rvrsl__ul_x4w_vsw_rfc">
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&amp;language=en_US" target="_blank">Unified Catalog User Permissions for Fee Reversal Service
                    Process</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&amp;language=en_US" target="_blank">Setup and Configuration for Fee Reversal Service Process
                    in Unified Catalog</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "Process the reimbursement for the ATM fee charged"
- "Refund the penalty fee applied to the account"

## Guidelines and Considerations

- Fee Reversal Request subagent doesn't automatically send any email notifications upon processing a reversal. However, users with Manage Agentforce Service Agents permission can modify the existing configuration to add this functionality if needed.