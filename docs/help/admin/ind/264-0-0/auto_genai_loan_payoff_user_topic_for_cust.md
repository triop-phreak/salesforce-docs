---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 306adeda265d174e48beacdd1a8d021618b618b064027eaecbc5cdcde7b73fd4
title: "Subagent: Request Loan Payoff Statement Request"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_loan_payoff_user_topic_for_cust.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_loan_payoff_user_topic_for_cust.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c71bc047ab17f1abb16f7cfc078d2825b0bc9026cb8bd7e2c221d1ce18eed46f
description: The Request Loan Payoff Statement subagent collects details such as the selected loan account, future payoff date, and delivery method. Confirms all details and creates a case to fulfill the request.
products:
  - Automotive
release: "264"
---
# Subagent: Request Loan Payoff Statement Request

The Request Loan Payoff Statement subagent collects details such as the selected loan account, future payoff date, and delivery method. Confirms all details and creates a case to fulfill the request.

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

            <td class="slds-cell-wrap" style="vertical-align:top;">RequestLoanPayoffStatementRequest</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_topic_config.htm&amp;language=en_US&amp;type=5" target="_blank">Get Topic Configuration</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_for_account.htm&amp;language=en_US&amp;type=5" target="_blank">Get Financial Accounts for an Account</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_loan_payoff.htm&amp;language=en_US&amp;type=5" target="_blank">Fetch Request Loan Payoff Statement
                  Details</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_addresses.htm&amp;language=en_US&amp;type=5" target="_blank">Get Financial Account Addresses</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_loan_payoff.htm&amp;language=en_US&amp;type=5" target="_blank">Create Case for Request Loan Payoff
                  Statement</a></p>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "How do I request a loan payoff statement?"
- “Can you send me the loan payoff details?”