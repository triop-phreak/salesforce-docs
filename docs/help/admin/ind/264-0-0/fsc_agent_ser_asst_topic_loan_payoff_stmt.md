---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23973b8bc7fefce914da720bcbd37968e537fcb65504beffbb14cbda4df183f6
title: "Subagent: Loan Payoff Statement"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_topic_loan_payoff_stmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_loan_payoff_stmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0a78a19b805214500209cb62d2e1a8089ac2632f2f7cfbc959e5cf4f9f7302e
description: Assists service reps capture client requests for a loan payoff statement for a specific loan account. Collects details such as the selected loan account, future payoff date, and delivery method (Email or Post). Confirms all details and creates a case to fulfill the request.
products:
  - Financial Services
release: "264"
---
# Subagent: Loan Payoff Statement

Assists service reps capture client requests for a loan payoff statement for a specific loan account. Collects details such as the selected loan account, future payoff date, and delivery method (Email or Post). Confirms all details and creates a case to fulfill the request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99129e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99129e71 ">To configure and use address update subagent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99129e71 ">
              <p>Financial Services Cloud Extension OR FSC Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access Banking Service Assistance</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99129e71 ">To use Agentforce Employee Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99129e71 ">Manage AI Agents and Manage Agentforce Employee Agents</td>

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

              <td class="slds-cell-wrap" style="vertical-align:top;">RequestLoanPayoffStatement</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US" target="_blank">Identify Record By Name</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a>
                </p>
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

- "How do I request a loan payoff statement?"
- “Can you send me the loan payoff details?”

## Set Up Loan Payoff Statement Subagent

Use these steps to set up the Loan Payoff Statement subagent for Agentforce Banking Service Employee Assistance.

1. Assign Unified Catalog permissions. See [Unified Catalog User Permissions for Financial Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&language=en_US).
2. Configure Request Loan Payoff Statement service process using Unified Catalog. See [Setup and Configuration for Financial Service Processes in Unified Catalog](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&language=en_US).
3. Create another integration definition.
    1. Click **\+ New**.
    2. Select **Apex Defined** as the type.
    3. Enter FSC\_RequestLoanPayoffStatementAgent as the name and developer name.
    4. Search for and select the `auto_fsc_common_service_processes.AssetFinLoanPyofStmtRqstIntegPrvd` Apex class.
    5. Confirm that the Attribute Value is FSC\_integrations\_V1\_0\_0.
    6. Save the definition and activate it.
4. [Setup and Configure Banking Service Employee Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_setup_parent.htm&language=en_US).