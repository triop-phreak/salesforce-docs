---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b88bd47f8256df670f390d7f70c250964f18f345ac301b2c8d7bb526a2f28ae
title: "Subagent: Fee Reversal Request"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_fee_reversal_user_topic_for_cust.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_fee_reversal_user_topic_for_cust.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da44addf66ea77d89888b403eeb8705c8de74c0422cfadd4d8f191998535ed5f
description: The Fee Reversal subagent collects financial account details, displays all relevant fee transactions, and prompts the user to select the specific transaction to create a case for reversal.
products:
  - Automotive
release: "264"
---
# Subagent: Fee Reversal Request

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

            <td class="slds-cell-wrap" style="vertical-align:top;">FeeReversalRequest</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_topic_config.htm&amp;language=en_US&amp;type=5" target="_blank">Get Topic Configuration</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_for_account.htm&amp;language=en_US&amp;type=5" target="_blank">Get Financial Accounts for an Account</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_transactions.htm&amp;language=en_US&amp;type=5" target="_blank">Get Financial Account Transactions</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_fee_reversal.htm&amp;language=en_US&amp;type=5" target="_blank">Create Case for Fee Reversal</a></p>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "Process the reversal for my late payment fee."
- "Reverse this transaction fee."