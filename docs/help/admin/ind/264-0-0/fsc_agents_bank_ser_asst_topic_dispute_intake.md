---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99d4578a7c8eaaed2dbd7749be4621b07352f09b6a545a9aaacc72d402d3101d
title: "Subagent: Transaction Dispute Intake Request"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_bank_ser_asst_topic_dispute_intake.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_bank_ser_asst_topic_dispute_intake.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31758573daf4f873788de7d5ec50ec2920db4d7d17f9c805348f0399a21be61b
description: Facilitate the official process for a customer to challenge an incorrect, fraudulent, or unauthorized charge on their account. The subagent collects transaction details and creates a dispute case for review.
products:
  - Financial Services
release: "264"
---
# Subagent: Transaction Dispute Intake Request

Facilitate the official process for a customer to challenge an incorrect, fraudulent, or unauthorized charge on their account. The subagent collects transaction details and creates a dispute case for review.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184158e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184158e67 ">To configure transaction dispute intake request subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184158e67 ">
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
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184158e67 ">To use transaction dispute intake request subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184158e67 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p>Industry Service Excellence</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Omnistudio User</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184158e67 ">To use and manage transaction dispute intake request subagent as catalog items for Experience Cloud Site and Third-Party Websites:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184158e67 ">
            <p style="margin-bottom:0;">Unified Catalog Community User</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184158e67 ">To run expression sets and lookup tables:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184158e67 ">
            <p style="margin-bottom:0;">Business Rule Engine Runtime permission set</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184158e67 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184158e67 ">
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

            <td class="slds-cell-wrap" style="vertical-align:top;">RaiseTransactionDisputeRequest</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_topic_config.htm&amp;language=en_US" target="_blank">Get Topic Config</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_for_account.htm&amp;language=en_US" target="_blank">Get Financial Accounts for an Account</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_transactions.htm&amp;language=en_US" target="_blank">Get Financial Account Transactions</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_enriched_details.htm&amp;language=en_US" target="_blank">Get Enriched Details of Transactions</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_reason_code.htm&amp;language=en_US" target="_blank">Get Reason Code for Transactions</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_reason_subcode.htm&amp;language=en_US" target="_blank">Get Reason SubCode for Transactions</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_dispute.htm&amp;language=en_US" target="_blank">Create Case for Transaction Dispute</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_set_verfd_con_bankng_ser_asst.htm&amp;language=en_US" target="_blank">Set Contact Id for Service Representative Agent
                  on Messaging Session</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&amp;language=en_US" target="_blank">Unified Catalog User Permissions for Transaction Dispute Management Service Process</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&amp;language=en_US" target="_blank">Setup and Configuration for Transaction Dispute Management Service Process in Unified Catalog</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Set Up Transaction Dispute Intake Request Subagent

Use these steps to set up the Transaction Dispute Intake Request subagent for Banking Service Assistant.

1. Assign Unified Catalog permissions. See Unified Catalog User Permissions for Financial Service Processes.
2. Configure Transaction Dispute Management service process using Unified Catalog. See Setup and Configuration for Financial Service Processes in Unified Catalog.
3. Set up transaction enrichment in Transaction Dispute Intake Request subagent through dispute intake Omniscript, business rules, and integration with any enrichment provider. See Transaction Enrichment for Transaction Dispute Management.
4. Configure the picklist values required for the `Fund Flow Direction` field on Dispute Item object.
5. Configure Dispute Reason Codes and Reason Subcodes and make sure that these codes are available by executing the `FSCTxnDisputeMgmt_GetReasonCode` and `FSCTxnDisputeMgmt_GetReasonSubCode` Integration Procedures in the Preview mode.
6. For fields on dispute-related objects, update the field-level security. See Assign Transaction Dispute Management Permissions to User.
7. Activate picklist values for the `Type` field on the Financial Account Transaction object:
    1. In Setup, go to **Object Manager**.
    2. Locate the **Financial Account Transaction** object and click **Fields & Relationships**.
    3. For the **Type** field, add these picklist values: `Credit` and `Debit`.
8. Create custom text fields for `Acquirer Reference Number` and `Card Acceptor Name` on the Financial Account Transaction object. The agent needs these fields to retrieve merchant-related details from third-party enrichment providers. See how to Create a Custom Field.
9. [Setup and Configure Banking Service Assistant](https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_setup.htm&release=264.0.0&type=5 "Automate routine banking services for customer service reps using AI Assistance with conversational capabilities. Use the Banking Service Assistant template to take quick action on service process requests, helping new or less experienced service reps become productive more quickly.").

## Examples of Utterances That Trigger This Subagent

- "I see a charge on my account that I didn't authorize"
- "There's a fraudulent transaction I need to dispute on my credit card"