---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 670df97757f40d8b074357f5b7e42759a300a3a07d342d0cab764473f29e5627
title: Banking Service Customer Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_service_cust_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_service_cust_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c03d7776e708f8dd12e4c78e1cebef4e222e8899bf5bad0f13cca894131aaff5
description: Use the Agentforce Banking Service Customer Assistance agent template to create agents that serve your banking customers across multiple channels. The secure, conversational AI agent uses prebuilt subagents and actions to autonomously resolve customer inquiries and create cases. Resolve issues faster by connecting on WhatsApp, Experience Cloud sites, and third-party websites.
products:
  - Financial Services
release: "264"
---
# Banking Service Customer Assistance

Use the Agentforce Banking Service Customer Assistance agent template to create agents that serve your banking customers across multiple channels. The secure, conversational AI agent uses prebuilt subagents and actions to autonomously resolve customer inquiries and create cases. Resolve issues faster by connecting on WhatsApp, Experience Cloud sites, and third-party websites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Make sure you review the available resources for [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&language=en_US) and [Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&language=en_US) before you implement Agentforce for your company as per your requirements.

Banking Service Customer Assistance subagents use these actions and associated Integration Procedures (IPs). You can customise these actions and Integration Procedures according to your business requirements. For more information, see [Extend the Banking Service Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_extend.htm&release=264.0.0&type=5 "Agentforce Banking Service Assistance templates include prebuilt subagents and Integration Procedure (IP) based agent actions. You can easily extend the templates to meet your specific business needs without the need for additional development. Customize topic configurations, add validation logic, or create new actions or subagents to match your requirements.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98381e91">Agent Action </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98381e94">Associated subagents</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98381e97">integration procedure (ip)</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e91 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_block_card.htm&amp;language=en_US" target="_blank">Create Case to Block Card</a></td>

          <td data-label="Associated subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e94 ">
            <ul>
              <li>Report Debit or Credit Card Request</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e97 ">ReportLostCard_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e91 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_fee_reversal.htm&amp;language=en_US" target="_blank">Fulfill Fee Reversal</a></td>

          <td data-label="Associated subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e94 ">
            <ul>
              <li>Fee Reversal Request</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e97 ">FSC_FulfillFeeReversal</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e91 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_fin_acc_addr_update.htm&amp;language=en_US" target="_blank">Create Case for Account Address Update</a></td>

          <td data-label="Associated subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e94 ">
            <ul>
              <li>Address Update Request</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e97 ">FSCAddressUpdate_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e91 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_lck_unlck_card.htm&amp;language=en_US" target="_blank">Create Case for Lock or Unlock Card</a></td>

          <td data-label="Associated subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e94 ">
            <ul>
              <li>Card Lock Management Request</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e97 ">FSCRtlLkUnlckCard_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e91 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_req_stmt_copies.htm&amp;language=en_US" target="_blank">Create Case for Request Statement
              Copies</a></td>

          <td data-label="Associated subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e94 ">
            <ul>
              <li>Financial Account Statement Request</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e97 ">RequestStatementCopies_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e91 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_transfer_funds.htm&amp;language=en_US" target="_blank">Create Case for Transfer Funds</a></td>

          <td data-label="Associated subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e94 ">
            <ul>
              <li>Funds Transfer to Own Account Request</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e97 ">TransferFundstoOwnAccount_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e91 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_acc_card_details.htm&amp;language=en_US" target="_blank">Get Card Details for an Account</a></td>

          <td data-label="Associated subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e94 ">
            <ul>
              <li>Card Lock Management Request</li>

              <li>Report Debit or Credit Card Request</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e97 ">FSC_GetCards</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e91 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_addresses.htm&amp;language=en_US" target="_blank">Get Financial Account Addresses</a></td>

          <td data-label="Associated subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e94 ">
            <ul>
              <li>Address Update Request</li>

              <li>Financial Account Statement Request</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e97 ">FSC_GetAccountAddress</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e91 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_acct_rstrnts.htm&amp;language=en_US" target="_blank">Get Account Restraints</a></td>

          <td data-label="Associated subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e94 ">
            <ul>
              <li>Funds Transfer to Own Account Request</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e97 ">FSC_GetAccountRestraints</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e91 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_balances.htm&amp;language=en_US" target="_blank">Get Financial Account Balances</a></td>

          <td data-label="Associated subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e94 ">
            <ul>
              <li>Funds Transfer to Own Account Request</li>

              <li>Financial Account Balances Request</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e97 ">FSC_GetFinancialAccountBalances</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e91 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_for_account.htm&amp;language=en_US" target="_blank">Get Financial Accounts for an Account</a></td>

          <td data-label="Associated subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e94 ">
            <ul>
              <li>Funds Transfer to Own Account Request</li>

              <li>Financial Account Balances Request</li>

              <li>Financial Account Transactions Request</li>

              <li>Financial Account Statement Request</li>

              <li>Fee Reversal Request</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e97 ">FSC_GetFA</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e91 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_transactions.htm&amp;language=en_US" target="_blank">Get Financial Account Transactions</a></td>

          <td data-label="Associated subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e94 ">
            <ul>
              <li>Fee Reversal Request</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e97 ">FSC_GetFinancialAccountTransactions</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e91 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_topic_config.htm&amp;language=en_US" target="_blank">Get Topic Config</a></td>

          <td data-label="Associated subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e94 ">
            <ul>
              <li>Funds Transfer to Own Account Request</li>

              <li>Financial Account Balances Request</li>

              <li>Financial Account Transactions Request</li>

              <li>Financial Account Statement Request</li>

              <li>Fee Reversal Request</li>

              <li>Report Credit or Debit Card Request</li>

              <li>Address Update Request</li>

              <li>Card Lock Management Request</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d98381e97 ">Topic_Config</td>

        </tr>
      </tbody>
    </table>

- **[Considerations for Agentforce Banking Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when using the Banking Service Customer Assistance template to create your agent.
- **[Setup and Configuration of Banking Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_setup.htm&release=264.0.0&type=5)**  
    Get your Banking Service Customer Assistance agent up and running. Prepare your Salesforce org, configure necessary user permissions, and deploy your agent by using the prebuilt template to automate the routine customer request intake process across multiple channels.
- **[Banking Service Customer Assistance Subagent Reference](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_ref.htm&release=264.0.0&type=5)**  
    A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions. Banking Service Customer Assistance agent contains a library of standard subagents designed to capture service process requests from customers.