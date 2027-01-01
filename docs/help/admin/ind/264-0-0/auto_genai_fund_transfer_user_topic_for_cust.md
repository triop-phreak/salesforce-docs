---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b340b126434245b5a0e7703b2146642a21c747664b5810120dba8d85be8c3f8
title: "Subagent: Funds Transfer To Own Account Request"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_fund_transfer_user_topic_for_cust.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_fund_transfer_user_topic_for_cust.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e77fd0c029e765133c09c013e5f0198157fd707d409e62cf4e1a0393470253b
description: The Funds Transfer to Own Account subagent retrieves all financial accounts associated with the customer, checks for any account restraints, and prompts the user to select the transfer type. The subagent then gathers the required details and creates a case for funds transfer.
products:
  - Automotive
release: "264"
---
# Subagent: Funds Transfer To Own Account Request

The Funds Transfer to Own Account subagent retrieves all financial accounts associated with the customer, checks for any account restraints, and prompts the user to select the transfer type. The subagent then gathers the required details and creates a case for funds transfer.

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

            <td class="slds-cell-wrap" style="vertical-align:top;">FundsTfrToOwnAcctRequest</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_topic_config.htm&amp;language=en_US&amp;type=5" target="_blank">Get Topic Configuration</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_for_account.htm&amp;language=en_US&amp;type=5" target="_blank">Get Financial Accounts for an
                    Account</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_balances.htm&amp;language=en_US&amp;type=5" target="_blank">Get Financial Account Balances</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_acct_rstrnts.htm&amp;type=5&amp;language=en_US" target="_blank">Get Account Restraints</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_transfer_funds.htm&amp;language=en_US&amp;type=5" target="_blank">Create Case for Transfer Funds</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "Initiate a loan payment of $450 from my account"
- "Initiate a loan payment from my Savings account to Lease account"