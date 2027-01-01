---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fda0585b2a92d102fdd688c82d9f79e9734db676493c2b2b05633092be23b25
title: "Subagent: Fee Reversal"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_fee_reversal_user_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_fee_reversal_user_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dd31f8431cd327d00c880f24a5332957a07258118da40d3598f92350707b36e
description: The Fee Reversal subagent collects financial account details, displays all relevant fee transactions, and prompts the user to select the specific transaction to create a case for reversal.
products:
  - Automotive
release: "264"
---
# Subagent: Fee Reversal

The Fee Reversal subagent collects financial account details, displays all relevant fee transactions, and prompts the user to select the specific transaction to create a case for reversal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">FeeReversal</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US&amp;type=5" target="_blank">Identify Record By Name</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US&amp;type=5" target="_blank">Query Records</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_topic_config.htm&amp;language=en_US&amp;type=5" target="_blank">Get Topic Config</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_for_account.htm&amp;language=en_US&amp;type=5" target="_blank">Get Financial Accounts for an Account</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_fee_reversal.htm&amp;language=en_US&amp;type=5" target="_blank">Create Case for Fee Reversal</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" id="auto_genai_fee_reversal_user_topic__fsc_agent_ser_asst_topic_funds_transfer_own_ul_x4w_vsw_rfc" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.auto_setup_service_processes_fee_reversal.htm&amp;type=5&amp;language=en_US" target="_blank">Fee Reversal</a></td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "Process the reversal for the late payment fee."
- "Reverse the transaction fee disputed by the customer."

## Guidelines and Considerations

- The Fee Reversal subagent doesn't automatically send any email notifications upon processing a reversal. However, users with Manage Agentforce Employee Agents permission can modify the existing configuration to add this functionality if needed.