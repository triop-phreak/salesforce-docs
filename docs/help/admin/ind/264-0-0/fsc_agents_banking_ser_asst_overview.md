---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 049b1a7c22cc9368eb45b1906d0e11b3b2a546606bd0f644f6d67310c17ae60f
title: Banking Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_banking_ser_asst_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b90cc93de5acc95cfcb779d0c75742b8e28c2ebb7cc2ab2477b2fa431db8e957
description: Use the Banking Service Assistant template to create an agent that proactively guides service reps through banking requests. Banking Service Assistant uses customer conversations to show request-specific information and provide dynamic service plans with recommended next steps. The agent prefills service request details for review and confirmation, reducing manual searches and helping service reps resolve requests faster
products:
  - Financial Services
release: "264"
---
# Banking Service Assistant

Use the Banking Service Assistant template to create an agent that proactively guides service reps through banking requests. Banking Service Assistant uses customer conversations to show request-specific information and provide dynamic service plans with recommended next steps. The agent prefills service request details for review and confirmation, reducing manual searches and helping service reps resolve requests faster

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Review the available resources for [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&language=en_US) and [Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&language=en_US) before implementing Agentforce for your company.

Banking Service Assistant subagents use agent actions and associated Integration Procedures (IPs). You can customize these actions and Integration Procedures according to your business requirements. For more information, see [Extend the Banking Service Assistance.](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_extend.htm&language=en_US)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190929e86">Agent Action</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190929e89">Associated Subagents</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190929e92">Integration Procedure (IP)</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_acc_closure.htm&amp;language=en_US" target="_blank">Create Case for Account Closure</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Account Closure Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">AccountClosure_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_complaint.htm&amp;language=en_US" target="_blank">Create Case for Complaint</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Complaint Intake Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">FSCComplaint_CreateCaseAF</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_block_card.htm&amp;language=en_US" target="_blank">Create Case to Block Card</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Report and Replace a Card Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">ReportLostCard_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_fee_reversal.htm&amp;language=en_US" target="_blank">Fulfill Fee Reversal</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Fee Reversal Request (Beta)</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">FSC_FulfillFeeReversal</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_fin_acc_addr_update.htm&amp;language=en_US" target="_blank">Create Case for Account Address Update</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Address Update Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">FSCAddressUpdate_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_chng_blng_cycle.htm&amp;language=en_US" target="_blank">Create Case for Change Billing Cycle</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Billing Cycle Management Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">FSCRtlChgBillCycl_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_lck_unlck_card.htm&amp;language=en_US" target="_blank">Create Case for Lock or Unlock Card</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Card Lock Management Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">FSCRtlLkUnlckCard_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_manage_card_settings.htm&amp;language=en_US" target="_blank">Create Case for Manage Card Settings</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Card Settings Management Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">ManageCardUsage_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_order_checkbook.htm&amp;language=en_US" target="_blank">Create Case for Order Checkbook</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Checkbook Order Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">OrderCheckbook_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_loan_payoff.htm&amp;language=en_US" target="_blank">Create Case for Request Loan Payoff Statement</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Loan Payoff Statement Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">RequestLoanPayoffStatement_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_req_stmt_copies.htm&amp;language=en_US" target="_blank">Create Case for Request Statement Copies</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Financial Account Statement Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">RequestStatementCopies_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_stop_check_payment.htm&amp;language=en_US" target="_blank">Create Case for Stop Check Payment</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Check Payment Cancellation Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">StopCheckPayment_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_transfer_funds.htm&amp;language=en_US" target="_blank">Create Case for Transfer Funds</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Funds Transfer to Own Account Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">TransferFundstoOwnAccount_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_travel_notification.htm&amp;language=en_US" target="_blank">Create Case for Travel Notification</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Travel Notification Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">NotifyTravelPlans_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_acc_card_details.htm&amp;language=en_US" target="_blank">Get Card Details for an Account</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">
            <p>Card Lock Management Request</p>
            <p>Report and Replace a Card Request</p>
            <p>Card Settings Management Request</p>
            <p>Billing Cycle Management Request</p>
            <p style="margin-bottom:0;">Card PIN Management Request</p>
          </td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">FSC_GetCards</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_card_settings.htm&amp;language=en_US" target="_blank">Get Card Settings</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Card Settings Management Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">FSCRtlServiceProcess_FetchCardControls</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_crnt_blng_details.htm&amp;language=en_US" target="_blank">Get Current Billing Cycle Details</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Billing Cycle Management Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">FSCRtlChgBillCycl_FetchCreditCardBillingDetails</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_addr_updt.htm&amp;language=en_US" target="_blank">Get Financial Account Addresses</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">
            <p>Address Update Request</p>
            <p>Checkbook Order</p>
            <p>Financial Account Statement</p>
            <p>Loan Payoff Statement</p>
            <p style="margin-bottom:0;">Card PIN Management Request</p>
          </td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">FSC_GetAccountAddress</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_acc_rstrnts.htm&amp;language=en_US" target="_blank">Get Account Restraints</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Funds Transfer to Own Account Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">FSC_GetAccountRestraints</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_funds_transfer.htm&amp;language=en_US" target="_blank">Get Financial Account Balances</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">
            <p>Funds Transfer to Own Account Request</p>
            <p style="margin-bottom:0;">Financial Account Balances Request</p>
          </td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">FSC_GetFinancialAccountBalances</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_for_account.htm&amp;language=en_US" target="_blank">Get Financial Accounts for an Account</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">
            <p>Funds Transfer to Own Account Request</p>
            <p>Financial Account Balances Request</p>
            <p>Financial Account Transactions Request</p>
            <p>Financial Account Statement Request</p>
            <p>Fee Reversal Request</p>
            <p>Loan Payoff Statement Request</p>
            <p>Checkbook Order Request</p>
            <p>Check Payment Cancellation Request</p>
            <p style="margin-bottom:0;">Transaction Dispute Intake Request</p>
          </td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">FSC_GetFA</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_transactions.htm&amp;language=en_US" target="_blank">Get Financial Account Transactions</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">
            <p>Fee Reversal Request</p>
            <p style="margin-bottom:0;">Transaction Dispute Intake</p>
          </td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">FSC_GetFinancialAccountTransactions</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_set_verfd_con_bankng_ser_asst.htm&amp;language=en_US" target="_blank">Set Verified Contact ID for Banking Service Assistant</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">
            <p>Funds Transfer to Own Account</p>
            <p>Complaint Intake Request</p>
            <p>Financial
              Account Balances Request</p>
            <p>Financial Account Transactions
              Request</p>
            <p>Financial Account Statement Request</p>
            <p>Fee Reversal
              Request</p>
            <p>Report and Replace a Card Request</p>
            <p>Address Update
              Request</p>
            <p>Card Lock Management Request</p>
            <p style="margin-bottom:0;">Account Closure Request</p>
          </td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">Topic_Config</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_enrich_trnsx.htm&amp;language=en_US" target="_blank">Get Enriched Details of Transactions</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Transaction Dispute Intake Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">FSCTxnDisputeMgmt_WrapperEnrich</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e86 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_trnsx_dispt.htm&amp;language=en_US" target="_blank">Create Case for Transaction Dispute</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e89 ">Transaction Dispute Intake Request</td>

          <td data-label="Integration Procedure (IP)" class="slds-cell-wrap" style="vertical-align:top;" headers="d190929e92 ">FSCTxnDisputeMgmt_DisputeCreateCase</td>

        </tr>
      </tbody>
    </table>

- **[Considerations for Banking Service Assistant](https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when using the Banking Service Assistant template to create your agent.
- **[Setup and Configuration of Banking Service Assistant](https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_setup.htm&release=264.0.0&type=5)**  
    Automate routine banking services for customer service reps using AI Assistance with conversational capabilities. Use the Banking Service Assistant template to take quick action on service process requests, helping new or less experienced service reps become productive more quickly.
- **[Banking Service Assistant Subagent Reference](https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_topic_overview.htm&release=264.0.0&type=5)**  
    A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions. Banking Service Assistant agent contains a library of standard subagents designed to capture service process requests from customers.