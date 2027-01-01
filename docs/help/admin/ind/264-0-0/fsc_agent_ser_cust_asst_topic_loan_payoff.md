---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2bafe61a75854b533b413f83fe96ad32463044e0bc336a1793fa9b3a21d7238
title: "Subagent: Loan Payoff Statement Request"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_topic_loan_payoff.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_loan_payoff.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8732945620a2eb0776f41c89378940276833f355f3e1ab41a2aae5de3c1bd9f2
description: Capture a customer’s request for a loan payoff statement, showing the exact amount needed to pay off their loan on a specific date. The subagent collects details such as the selected loan account, future payoff date, and delivery method (Email or Post), confirms all details, creates a case to fulfill the request, and then shares the case number with the customer.
products:
  - Financial Services
release: "264"
---
# Subagent: Loan Payoff Statement Request

Capture a customer’s request for a loan payoff statement, showing the exact amount needed to pay off their loan on a specific date. The subagent collects details such as the selected loan account, future payoff date, and delivery method (Email or Post), confirms all details, creates a case to fulfill the request, and then shares the case number with the customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with <span>Financial Services Cloud</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d219222e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d219222e74 ">To configure loan payoff statement request subagent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219222e74 ">
              <p>Financial Services Cloud Extension OR FSC Service</p>
              <p>AND</p>
              <p>Industry Service Excellence</p>
              <p>AND</p>
              <p>Omnistudio Admin</p>
              <p>AND</p>
              <p>Unified Catalog Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Context Service Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d219222e74 ">To use loan payoff statement request subagent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219222e74 ">
              <p>Financial Services Cloud Extension OR FSC Service</p>
              <p>AND</p>
              <p>Industry Service Excellence</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d219222e74 ">To let agent use and manage loan payoff statement request subagent as catalog items
              for Whatsapp and Voice:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219222e74 ">Unified Catalog Agent</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d219222e74 ">To use and manage loan payoff statement request subagent as catalog items for
              Community Portal and Third-Party Websites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219222e74 ">Unified Catalog Community User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d219222e74 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219222e74 ">Agentforce Service Agent User</td>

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

              <td class="slds-cell-wrap" style="vertical-align:top;">RequestLoanPayoffStatementRequest</td>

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
                  <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_loan_payoff.htm&amp;language=en_US" target="_blank">Fetch Request Loan Payoff Statement Details</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_addresses.htm&amp;language=en_US" target="_blank">Get Financial Account Addresses</a>
                </p>
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_loan_payoff.htm&amp;language=en_US" target="_blank">Create Case for Request Loan Payoff Statement</a>
                </p>
              </td>

            </tr>
          </tbody>
        </table>

## Examples of Utterances That Trigger This Subagent

- "Can you provide me with my loan payoff amount?"
- “I need a payoff statement for my auto loan”

## Set Up Loan Payoff Statement Request Subagent

Use these steps to set up the Loan Payoff Statement Request subagent for Agentforce Banking Service Customer Assistance.

1. Assign Unified Catalog permissions. See [Unified Catalog User Permissions for Financial Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&language=en_US).
2. Configure Request Loan Payoff Statement service process using Unified Catalog. See [Setup and Configuration for Financial Service Processes in Unified Catalog](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&language=en_US).
3. Create another integration definition.
    1. Click **\+ New**.
    2. Select **Apex Defined** as the type.
    3. Enter FSC\_RequestLoanPayoffStatementAgent as the name and developer name.
    4. Search for and select the `auto_fsc_common_service_processes.AssetFinLoanPyofStmtRqstIntegPrvd` Apex class.
    5. Confirm that the Attribute Value is FSC\_integrations\_V1\_0\_0.
    6. Save the definition and activate it.
4. [Setup and Configure Banking Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_setup.htm&language=en_US).