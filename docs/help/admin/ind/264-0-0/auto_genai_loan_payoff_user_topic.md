---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b81f5872cb4d8fe213d1b1914b5701b86cf8c7a95e96bc412ce55927fc7aa00b
title: "Subagent: Request Loan Payoff Statement"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_loan_payoff_user_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_loan_payoff_user_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 078d4c7f460e56381c6bad907be98f581a85dd67b42f25a6dc70b295a39aaf16
description: The Request Loan Payoff Statement subagent collects details such as the selected loan account, future payoff date, and delivery method. Confirms all details and creates a case to fulfill the request.
products:
  - Automotive
release: "264"
---
# Subagent: Request Loan Payoff Statement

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

            <td class="slds-cell-wrap" style="vertical-align:top;">RequestLoanPayoffStatement</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US&amp;type=5" target="_blank">Identify Record By Name</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US&amp;type=5" target="_blank">Query Records</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_topic_config.htm&amp;language=en_US&amp;type=5" target="_blank">Get Topic Config</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_for_account.htm&amp;language=en_US&amp;type=5" target="_blank">Get Financial Accounts for an Account</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_loan_payoff.htm&amp;language=en_US&amp;type=5" target="_blank">Fetch Request Loan Payoff Statement
                  Details</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_addresses.htm&amp;language=en_US&amp;type=5" target="_blank">Get Financial Account Addresses</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_loan_payoff.htm&amp;language=en_US&amp;type=5" target="_blank">Create Case for Request Loan Payoff
                  Statement</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" id="auto_genai_loan_payoff_user_topic__fsc_agent_ser_asst_topic_funds_transfer_own_ul_x4w_vsw_rfc" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.auto_setup_service_processes_rqst_loan_payoff.htm&amp;type=5&amp;language=en_US" target="_blank">Request Loan Payoff</a></td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "How do I request a loan payoff statement?"
- “Can you send me the loan payoff details?”