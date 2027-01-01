---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac55e1d8866efaba084ae69398e2ef1896d219f52a25dc95c6f6eeb63b62f494
title: "Subagent: Loan Payoff Statement Request"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_bank_ser_asst_topic_loan_payoff.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_bank_ser_asst_topic_loan_payoff.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b9f153c8c1a32fa5a95155b91e94a249aee79c18ae859e6841467add786a283
description: Capture a customer’s request for a loan payoff statement, showing the exact amount needed to pay off their loan on a specific date. The subagent collects details such as the selected loan account, future payoff date, and delivery method (Email or Post), confirms all details, creates a case to fulfill the request, and then shares the case number with the customer.
products:
  - Financial Services
release: "264"
---
# Subagent: Loan Payoff Statement Request

Capture a customer’s request for a loan payoff statement, showing the exact amount needed to pay off their loan on a specific date. The subagent collects details such as the selected loan account, future payoff date, and delivery method (Email or Post), confirms all details, creates a case to fulfill the request, and then shares the case number with the customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d318366e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d318366e67 ">To configure loan payoff statement request subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d318366e67 ">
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
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d318366e67 ">To use loan payoff statement request subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d318366e67 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p>Industry Service Excellence</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Omnistudio User</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d318366e67 ">To let agent use and manage loan payoff statement request subagent as catalog items for Whatsapp and Voice:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d318366e67 ">
            <p style="margin-bottom:0;">Unified Catalog Agent</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d318366e67 ">To use and manage loan payoff statement request subagent as catalog items for Experience Cloud Site and Third-Party Websites:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d318366e67 ">
            <p style="margin-bottom:0;">Unified Catalog Community User</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d318366e67 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d318366e67 ">
            <p style="margin-bottom:0;">Agentforce Service Agent User</p>
          </td>

        </tr>
      </tbody>
    </table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">RequestLoanPayoffStatementRequest</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_topic_config.htm&amp;language=en_US" target="_blank">Get Topic Config</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_for_account.htm&amp;language=en_US" target="_blank">Get Financial Accounts for an Account</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_fetch_loan_payoff_details.htm&amp;language=en_US" target="_blank">Fetch Request Loan Payoff Statement Details</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_addresses.htm&amp;language=en_US" target="_blank">Get Financial Account Addresses</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_req_loan_payoff_stmt.htm&amp;language=en_US" target="_blank">Create Case for Request Loan Payoff Statement</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_set_verfd_con_bankng_ser_asst.htm&amp;language=en_US" target="_blank">Set Contact Id for Service Representative Agent
                  on Messaging Session</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&amp;language=en_US" target="_blank">Unified Catalog User Permissions for Loan Payoff Statement Request Service Process</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&amp;language=en_US" target="_blank">Setup and Configuration for Loan Payoff Statement Request Service Process in Unified Catalog</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Set Up Loan Payoff Statement Subagent

Use these steps to set up the Loan Payoff Statement subagent for Agentforce Banking Service Assistant.

1. Assign Unified Catalog permissions. See Unified Catalog User Permissions for Financial Service Processes.
2. Configure Request Loan Payoff Statement service process using Unified Catalog. See Setup and Configuration for Financial Service Processes in Unified Catalog.
3. Create an integration definition:
    1. Click **New**.
    2. Select **Apex Defined** as the type.
    3. Enter `FSC_RequestLoanPayoffStatementAgent` as the name and developer name.
    4. Search for and select the `auto_fsc_common_service_processes.AssetFinLoanPyofStmtRqstIntegPrvd` Apex class.
    5. Confirm that the Attribute Value is `FSC_integrations_V1_0_0`.
    6. Save the definition and activate it.
4. [Setup and Configure Banking Service Assistant](https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_setup.htm&release=264.0.0&type=5 "Automate routine banking services for customer service reps using AI Assistance with conversational capabilities. Use the Banking Service Assistant template to take quick action on service process requests, helping new or less experienced service reps become productive more quickly.").

## Examples of Utterances That Trigger This Subagent

- "Can you provide me with my loan payoff amount?"
- "I need a payoff statement for my auto loan"