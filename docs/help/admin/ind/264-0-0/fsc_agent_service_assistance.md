---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d8328c88d1a3bce64c23d3c7e091c58b8c72e0f6dd620237c6d1bc7a83d164e
title: Banking Service Employee Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_service_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_service_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd08c44bce7e832835e13848da7aad9ae46ee0f3654da34f8d8b889849af2d91
description: Quickly create banking service process requests for customer service reps by using Banking Service Employee Assistance. Bring the power of Agentforce Generative AI to help customer service reps deliver more personalized service and reach resolutions faster. Banking Service Employee Assistance is a trusted, conversational AI Assistance that uses prebuilt subagents and actions to capture details and automates case creation for a service process request.
products:
  - Financial Services
release: "264"
---
# Banking Service Employee Assistance

Quickly create banking service process requests for customer service reps by using Banking Service Employee Assistance. Bring the power of Agentforce Generative AI to help customer service reps deliver more personalized service and reach resolutions faster. Banking Service Employee Assistance is a trusted, conversational AI Assistance that uses prebuilt subagents and actions to capture details and automates case creation for a service process request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Make sure you review the available resources for [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&language=en_US) and [Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&language=en_US) before you implement Agentforce for your company as per your requirements.

Banking Service Employee Assistance subagents use these actions and associated Integration Procedures (IPs). You can customise these actions and Integration Procedures according to your business requirements. For more information, see [Extend the Banking Service Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_extend.htm&release=264.0.0&type=5 "Agentforce Banking Service Assistance templates include prebuilt subagents and Integration Procedure (IP) based agent actions. You can easily extend the templates to meet your specific business needs without the need for additional development. Customize topic configurations, add validation logic, or create new actions or subagents to match your requirements.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d335207e90">Agent Action </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d335207e93">Associated Subagents</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d335207e96">integration procedure (ip)</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_block_card.htm&amp;language=en_US" target="_blank">Create Case to Block Card</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Report Debit or Credit Card</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">ReportLostCard_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_fee_reversal.htm&amp;language=en_US" target="_blank">Fulfill Fee Reversal</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Fee Reversal</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSC_FulfillFeeReversal</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_fin_acc_addr_update.htm&amp;language=en_US" target="_blank">Create Case for Account Address Update</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Address Update</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSCAddressUpdate_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_chng_blng_cycle.htm&amp;language=en_US" target="_blank">Create Case for Change Billing Cycle</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Billing Cycle Management</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSCRtlChgBillCycl_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_lck_unlck_card.htm&amp;language=en_US" target="_blank">Create Case for Lock or Unlock Card</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Card Lock Management</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSCRtlLkUnlckCard_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_manage_card_settings.htm&amp;language=en_US" target="_blank">Create Case for Manage Card Settings</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Card Settings Management</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">ManageCardUsage_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_order_checkbook.htm&amp;language=en_US" target="_blank">Create Case for Order Checkbook</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Checkbook Order</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">OrderCheckbook_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_loan_payoff.htm&amp;language=en_US" target="_blank">Create Case for Request Loan Payoff
              Statement</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Loan Payoff Statement</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">RequestLoanPayoffStatement_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_req_stmt_copies.htm&amp;language=en_US" target="_blank">Create Case for Request Statement
              Copies</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Financial Account Statement</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">RequestStatementCopies_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_stop_check_payment.htm&amp;language=en_US" target="_blank">Create Case for Stop Check Payment</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Checkbook Payment Cancellation</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">StopCheckPayment_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_transfer_funds.htm&amp;language=en_US" target="_blank">Create Case for Transfer Funds</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Funds Transfer to Own Account</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">TransferFundstoOwnAccount_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_travel_notification.htm&amp;language=en_US" target="_blank">Create Case for Travel Notification</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Travel Notification</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">NotifyTravelPlans_CreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_acc_card_details.htm&amp;language=en_US" target="_blank">Get Card Details for an Account</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Card Lock Management</li>

              <li>Report Debit or Credit Card</li>

              <li>Card Settings Management</li>

              <li>Billing Cycle Management</li>

              <li>Card PIN Management</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSC_GetCards</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_card_settings.htm&amp;language=en_US" target="_blank">Get Card Settings</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Card Settings Management</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSCRtlServiceProcess_FetchCardControls</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_crnt_blng_details.htm&amp;language=en_US" target="_blank">Get Current Billing Cycle Details</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Billing Cycle Management</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSCRtlChgBillCycl_FetchCreditCardBillingDetails</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_addresses.htm&amp;language=en_US" target="_blank">Get Financial Account Addresses</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Address Update</li>

              <li>Checkbook Order</li>

              <li>Financial Account Statement</li>

              <li>Loan Payoff Statement</li>

              <li>Card PIN Management</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSC_GetAccountAddress</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_acct_rstrnts.htm&amp;language=en_US" target="_blank">Get Account Restraints</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Funds Transfer to Own Account</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSC_GetAccountRestraints</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_balances.htm&amp;language=en_US" target="_blank">Get Financial Account Balances</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Funds Transfer to Own Account</li>

              <li>Financial Account Balances</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSC_GetFinancialAccountBalances</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_for_account.htm&amp;language=en_US" target="_blank">Get Financial Accounts for an Account</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Funds Transfer to Own Account</li>

              <li>Financial Account Balances</li>

              <li>Financial Account Transactions</li>

              <li>Financial Account Statement</li>

              <li>Fee Reversal</li>

              <li>Loan Payoff Statement</li>

              <li>Checkbook Order</li>

              <li>Checkbook Payment Cancellation</li>

              <li>Transaction Dispute Intake</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSC_GetFA</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_transactions.htm&amp;language=en_US" target="_blank">Get Financial Account Transactions</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Fee Reversal</li>

              <li>Transaction Dispute Intake</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSC_GetFinancialAccountTransactions</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_loan_payoff.htm&amp;language=en_US" target="_blank">Fetch Request Loan Payoff Statement
              Details</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Loan Payoff Statement</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">RequestLoanPayoffStatement_GetLoanPayoffDetails</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_new_blng_cycle_details.htm&amp;language=en_US" target="_blank">Get New Billing Cycle Details</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Billing Cycle Management</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSCRtlChgBillCycl_NewBillingCycleDetails</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_topic_config.htm&amp;language=en_US" target="_blank">Get Topic Config</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Funds Transfer to Own Account</li>

              <li>Financial Account Balances</li>

              <li>Financial Account Transactions</li>

              <li>Financial Account Statement</li>

              <li>Fee Reversal</li>

              <li>Report Credit or Debit Card</li>

              <li>Address Update</li>

              <li>Card Lock Management</li>

              <li>Billing Cycle Management</li>

              <li>Loan Payoff Statement</li>

              <li>Checkbook Order</li>

              <li>Checkbook Payment Cancellation</li>

              <li>Card Settings Management</li>

              <li>Travel Notification</li>

              <li>Transaction Dispute Intake</li>

              <li>Card PIN Management</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">Topic_Config</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_enrich_trnsx.htm&amp;language=en_US" target="_blank">Get Enriched Details of Transactions</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Transaction Dispute Intake</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSCTxnDisputeMgmt_WrapperEnrich</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_reason_codes_trnsx.htm&amp;language=en_US" target="_blank">Get Reason Code for Transactions</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Transaction Dispute Intake</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSCTxnDisputeMgmt_GetReasonCode</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_reason_subcode_trnsx.htm&amp;language=en_US" target="_blank">Get Reason SubCode for Transactions</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Transaction Dispute Intake</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSCTxnDisputeMgmt_GetReasonSubCode</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_trnsx_dispt.htm&amp;language=en_US" target="_blank">Create Case for Transaction Dispute</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Transaction Dispute Intake</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSCTxnDisputeMgmt_DisputeCreateCase</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e90 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_trnsx_dispt_qstnre.htm&amp;language=en_US" target="_blank">Get Transaction Dispute Questionnaire</a></td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e93 ">
            <ul>
              <li>Transaction Dispute Intake</li>

            </ul>
          </td>

          <td data-label="integration procedure (ip)" class="slds-cell-wrap" style="vertical-align:top;" headers="d335207e96 ">FSCTxnDisputeMgmt_GetReqParamForQnr</td>

        </tr>
      </tbody>
    </table>

## Explore and Learn

Watch this video to understand how you can use Banking Service Employee Assistance.

If you aren’t able to watch the video in full screen, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/play_btn.png)Banking Service Employee Assistance](https://salesforce.vidyard.com/watch/6dVv2JE2gTyJ7nd7ARGfnh).

- **[Considerations for Agentforce Banking Service Employee Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_considerations.htm&release=264.0.0&type=5)**  
    Before creating an agent using the Banking Service Employee Assistance template, consider supported functionality, usage, limitations and allowances, limits, and other issues.
- **[Setup and Configuration of Banking Service Employee Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_setup_parent.htm&release=264.0.0&type=5)**  
    Automate routine banking services for customer service reps using AI Assistance with conversational capabilities. Use the Banking Service Employee Assistance template of type Agentforce Employee agent to take quick action on service process requests, helping new or less experienced service reps become productive more quickly.
- **[Banking Service Employee Assistance Subagent Reference](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topics_parent.htm&release=264.0.0&type=5)**  
    A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions. Banking Service Employee Assistance agent contains a library of standard subagents designed for service reps to capture service process requests.