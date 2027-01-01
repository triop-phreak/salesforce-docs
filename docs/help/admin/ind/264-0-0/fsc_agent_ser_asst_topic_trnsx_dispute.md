---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b241265a5309fa76ff08c6e9849796323e105e87c6cbd1569606f0d625befa7f
title: "Subagent: Transaction Dispute Intake"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_topic_trnsx_dispute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_trnsx_dispute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 951487305c871ee59bbc2562e5f7a9e2bb2cf0b0868731a45a04d6099afb361b
description: Guides service reps through the financial transaction dispute process. Capture essential details like reason codes, display merchant insights, and support optional questionnaires to submit claims efficiently.
products:
  - Financial Services
release: "264"
---
# Subagent: Transaction Dispute Intake

Guides service reps through the financial transaction dispute process. Capture essential details like reason codes, display merchant insights, and support optional questionnaires to submit claims efficiently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49447e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49447e67 ">To configure and use transaction dispute intake subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49447e67 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Access Banking Service Assistance</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49447e67 ">To use Agentforce Employee Agent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49447e67 ">Manage AI Agents and Manage Agentforce Employee Agents</td>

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

            <td class="slds-cell-wrap" style="vertical-align:top;">TransactionDisputeIntake</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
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
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_transactions.htm&amp;language=en_US" target="_blank">Get Financial Account Transactions</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_enrich_trnsx.htm&amp;language=en_US" target="_blank">Get Enriched Details of Transactions</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_reason_codes_trnsx.htm&amp;language=en_US" target="_blank">Get Reason Code for Transactions</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_reason_subcode_trnsx.htm&amp;language=en_US" target="_blank">Get Reason SubCode for Transactions</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_trnsx_dispt.htm&amp;language=en_US" target="_blank">Create Case for Transaction Dispute</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_trnsx_dispt_qstnre.htm&amp;language=en_US" target="_blank">Get Transaction Dispute Questionnaire</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_transaction_dispute_management.htm&amp;language=en_US" target="_blank">Set Up Transaction Dispute Management</a></td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "Show the customer’s current balance."
- "Fetch the current balance for the credit card."

- **[Set Up Transaction Dispute Intake Subagent](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_trnsx_dspt_setup.htm&release=264.0.0&type=5)**  
    Use these steps to set up the Transaction Dispute Intake subagent for Agentforce Banking Service Employee Assistance.