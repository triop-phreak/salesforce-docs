---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55c6441244afcb26a1a7ec05d105960fe39e45cd6e975b36ef1c3aff0b4138f0
title: "Subagent: Funds Transfer to Own Account Request"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_bank_ser_asst_topic_funds_transfer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_bank_ser_asst_topic_funds_transfer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24b7ea47ab897500ee4c30e8f741ff964a40a081eb4c3365a880b5458d28ecf3
description: Initiates one-time or recurring transfers between internal and external accounts, including loan and credit card payments. This subagent retrieves eligible accounts, validates for restraints, and creates a case for a service rep to process the transaction.
products:
  - Financial Services
release: "264"
---
# Subagent: Funds Transfer to Own Account Request

Initiates one-time or recurring transfers between internal and external accounts, including loan and credit card payments. This subagent retrieves eligible accounts, validates for restraints, and creates a case for a service rep to process the transaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d306831e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d306831e67 ">To assign permission sets to users:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d306831e67 ">
            <p>FSC Service</p>
            <p>AND</p>
            <p>Omnistudio User</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Industry Service Excellence</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d306831e67 ">To use Agentforce Service Agent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d306831e67 ">
            <p style="margin-bottom:0;">Agentforce Service Agent User</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d306831e67 ">To run prompt templates:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d306831e67 ">
            <p style="margin-bottom:0;">Execute Prompt Templates user permission</p>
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

            <td class="slds-cell-wrap" style="vertical-align:top;">FundsTfrToOwnAcctRequest</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_account_restraints.htm&amp;language=en_US" target="_blank">Get Account Restraints</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_topic_config.htm&amp;language=en_US" target="_blank">Get Topic Config</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_for_account.htm&amp;language=en_US" target="_blank">Get Financial Accounts for an Account</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_balances.htm&amp;language=en_US" target="_blank">Get Financial Account Balances</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_transfer_funds.htm&amp;language=en_US" target="_blank">Create Case for Transfer Funds</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_set_verfd_con_bankng_ser_asst.htm&amp;language=en_US" target="_blank">Set Contact Id for Service Representative Agent
                  on Messaging Session</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&amp;language=en_US" target="_blank">Unified Catalog User Permissions for Funds Transfer to Own Account Request Service Process</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&amp;language=en_US" target="_blank">Setup and Configuration for Funds Transfer to Own Account Request Service Process in Unified Catalog</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Considerations

Both one-time and recurring loan and credit card payment transfers only support fixed numerical amounts. Rule-based transfers, like Pay Minimum Due, aren't currently supported.

## Set Up Funds Transfer to Own Account Subagent

Use these steps to set up the Funds Transfer to Own Account subagent for Banking Service Assistant.

1. Assign Unified Catalog permissions. See Unified Catalog User Permissions for Financial Service Processes.
2. Configure Transfer Funds to Own Account service process using Unified Catalog. See Setup and Configuration for Financial Service Processes in Unified Catalog.
3. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The Fund Transfer Request object is available only in the FSC Standard Objects and not in the FSC Managed Package objects. If you use the FSC Managed Package objects, create a custom object to handle fund transfer requests.
4. If you’re using FSC Standard objects, Configure Required Fields for the Fund Transfer Request Object.
5. Create integration definition:
    1. Click **New**.
    2. Select **Apex Defined** as the type.
    3. Enter `FSC_GetAccountRestraints` as the name and developer name.
    4. Search for and select the `fscserviceprocess.FSCGetAccountRestraints` Apex class.
    5. Confirm that the Attribute Value is `FSC_integrations_V1_0_0`.
    6. Save the definition and activate it.
6. [Setup and Configure Banking Service Assistant](https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_setup.htm&release=264.0.0&type=5 "Automate routine banking services for customer service reps using AI Assistance with conversational capabilities. Use the Banking Service Assistant template to take quick action on service process requests, helping new or less experienced service reps become productive more quickly.").

## Examples of Utterances That Trigger This Subagent

- "Initiate a case for a one-time transfer of $875 from account xxxxxxx630 to account xxxxxxx147"
- "Start a case for a recurring payment of $65 from account DEBIT-987 to account UTILITY-654, every other Friday, for 12 payments"
- "Process a one-time transfer of $450 from account SOURCE-ACCOUNT to account DESTINATION-ACCOUNT"