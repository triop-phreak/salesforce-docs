---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80969db3dea36689fad85c9b8abc4e2ea23b9b51ba27b0bd17aa8a11def6c1d9
title: "Subagent: Funds Transfer to Own Account"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_topic_funds_transfer_own.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_funds_transfer_own.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b171e29f534691ad933582ba3f1a7a1609ee6d5b152efb3b9889da5efac82b15
description: Assists service reps in capturing client requests to set up fund transfers between their financial accounts. This service supports transfers between internal-to-internal accounts, external-to-internal accounts, and internal-to-external accounts, including Own Account Transfers, Loan Payments, and Credit Card Payments. The Funds Transfer to Own Account subagent retrieves all financial accounts associated with the customer, checks for any account restraints, and prompts the user to select the transfer type. The subagent then gathers the required details and creates a case for funds transfer.
products:
  - Financial Services
release: "264"
---
# Subagent: Funds Transfer to Own Account

Assists service reps in capturing client requests to set up fund transfers between their financial accounts. This service supports transfers between internal-to-internal accounts, external-to-internal accounts, and internal-to-external accounts, including Own Account Transfers, Loan Payments, and Credit Card Payments. The Funds Transfer to Own Account subagent retrieves all financial accounts associated with the customer, checks for any account restraints, and prompts the user to select the transfer type. The subagent then gathers the required details and creates a case for funds transfer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d293965e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d293965e71 ">To assign permission sets to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d293965e71 ">
              <p>FSC Service</p>
              <p>AND</p>
              <p>Omnistudio User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Industry Service Excellence</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d293965e71 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d293965e71 ">
              <p>Agent Platform Builder permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Agentforce Default Admin permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d293965e71 ">To use Agentforce Employee Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d293965e71 ">Manage AI Agents and Manage Agentforce Employee Agents</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d293965e71 ">To use Banking Service Assistance:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d293965e71 ">
              <p>Einstein for Financial Services user permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access Banking Service Assistance</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d293965e71 ">To run prompt templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d293965e71 ">Execute Prompt Templates user permission</td>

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

              <td class="slds-cell-wrap" style="vertical-align:top;">FundsTransferToOwnAccount</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_acc_rstrnts.htm&amp;language=en_US" target="_blank">Get Account Restraints</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_topic_config.htm&amp;language=en_US" target="_blank">Get Topic Config</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_for_account.htm&amp;language=en_US" target="_blank">Get Financial Accounts for an Account</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_balances.htm&amp;language=en_US" target="_blank">Get Financial Account Balances</a>
                </p>
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_transfer_funds.htm&amp;language=en_US" target="_blank">Create Case for Transfer Funds</a>
                </p>
              </td>

            </tr>
          </tbody>
        </table>

## Examples of Utterances That Trigger This Subagent

- "Process a one-time transfer of $450 from James Doe’s account to their emergency fund."
- "Initiate a case for a one-time transfer of $875 from account 7418529630 to account 0369258147."

## Considerations

- Both one-time and recurring loan and credit card payment transfers only support fixed numerical amounts. Rule-based transfers, like Pay Minimum Due, aren't currently supported.

## Set Up Funds Transfer to Own Account Subagent

Use these steps to set up the Funds Transfer to Own Account subagent for Agentforce Banking Service Employee Assistance.

1. Assign Unified Catalog permissions. See [Unified Catalog User Permissions for Financial Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&language=en_US).
2. Configure Transfer Funds to Own Account service process using Unified Catalog. See [Setup and Configuration for Financial Service Processes in Unified Catalog](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&language=en_US).
3. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The Fund Transfer Request object is available only in the FSC Standard Objects and not in the FSC Managed Package objects. If you use the FSC Managed Package objects, create a custom object to handle fund transfer requests.
    
    If you’re using FSC Standard objects, [Configure Required Fields for the Fund Transfer Request Object](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_cnfig_fields_for_fndtrnsfer_rqst.htm&language=en_US).
4. Create another integration definition.
    1. Click **\+ New**.
    2. Select **Apex Defined** as the type.
    3. Enter FSC\_GetAccountRestraints as the name and developer name.
    4. Search for and select the `fscserviceprocess.FSCGetAccountRestraints` Apex class.
    5. Confirm that the Attribute Value is FSC\_integrations\_V1\_0\_0.
    6. Save the definition and activate it.
5. [Setup and Configure Banking Service Employee Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_setup_parent.htm&language=en_US).