---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 461cb9462de7f3c5c777a2981a92d3ba4cc6ff152ae87945485137292aa45c63
title: Banking Service Employee Assistance in Slack Subagents, Data Mappers, and Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_subagents_datamap_ip.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_subagents_datamap_ip.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a24d7c6a4760e7bc7805cd540df6a3b2c1360926b4a990197aa31c04d89d25aa
description: The Create Case action in the Banking Service Employee Agent subagents for Slack sets the Case Origin to Phone. To show Slack as the origin on these cases, add Slack to the Case Origin picklist, and then update the Data Mappers, Integration Procedures and flows to pass Slack in the case origin payload.
products:
  - Financial Services
release: "264"
---
# Banking Service Employee Assistance in Slack Subagents, Data Mappers, and Integration Procedures

The Create Case action in the Banking Service Employee Agent subagents for Slack sets the Case Origin to Phone. To show Slack as the origin on these cases, add Slack to the Case Origin picklist, and then update the Data Mappers, Integration Procedures and flows to pass Slack in the case origin payload.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Subagent</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Action Label</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">DataMapper</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Integration Procedure</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">TravelNotificationRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_travel_notification.htm&amp;language=en_US" target="_blank">Create Case For Travel Notification</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCRtlTransformNotifyTravelPlanDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">NotifyTravelPlans_CreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">CardPINManagementRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_fulfill_card_pin_reset.htm&amp;language=en_US" target="_blank">Fulfill Card PIN Reset</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCRtlTransformResetPinDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">ResetPin_CreateCase </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">CreditLimitRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_credit_limit.htm&amp;language=en_US" target="_blank">Create Credit Limit Case</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCRtlManageCreditLimitDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCRtlManageCreditLimit_CreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">CheckPaymentCancellationRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_stop_check_payment.htm&amp;language=en_US" target="_blank">Create Case For Stop Check Payment</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCRtlTransformStopCheckPaymentDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">StopCheckPayment_CreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">RequestLoanPayoffStatementRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_loan_payoff.htm&amp;language=en_US" target="_blank">Create Case for Request Loan Payoff
              Statement</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCTransformRequestLoanPayoffStatementDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">RequestLoanPayoffStatement_CreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">BillingCycleManagementRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_chng_blng_cycle.htm&amp;language=en_US" target="_blank">Create Case for Change Billing Cycle</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCRtlTransformChangeBillingCycleDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCRtlChgBillCycl_CreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">CardActivationRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_card_activation.htm&amp;language=en_US" target="_blank">Create Case For Card Activation</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCRtlTransformCardActivationDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">CardActivation_CreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">CheckbookOrderRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_order_checkbook.htm&amp;language=en_US" target="_blank">Create Case For Order Checkbook</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCTransformOrderCheckBookDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">OrderCheckbook_CreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">CardLockManagementRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_lck_unlck_card.htm&amp;language=en_US" target="_blank">Create Case for Lock Unlock Card</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCRtlTransformLockUnlockCardDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCRtlLkUnlckCard_CreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">CardSettingsManagementRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_manage_card_settings.htm&amp;language=en_US" target="_blank">Create Case For Manage Card Settings</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCRtlTransformManageCardUsageDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">ManageCardUsage_CreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">StandingInstructionManagementRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_manage_standing_instructions.htm&amp;language=en_US" target="_blank">Create Case For Manage Standing
              Instructions</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCTransformManageStandingInstructionDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">ManageStandingInstructions_CreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">FundsTfrToOwnAcctRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_transfer_funds.htm&amp;language=en_US" target="_blank">Create Case For Transfer Funds</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCTransformTransferFundsToOwnAccountDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TransferFundsToOwnAccount_CreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">RaiseTransactionDisputeRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_trnsx_dispt.htm&amp;language=en_US" target="_blank">Create Case for Transaction Dispute</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCTransformDisputeManagementDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCTxnDisputeMgmt_DisputeCreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">FinclAcctStatementRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_req_stmt_copies.htm&amp;language=en_US" target="_blank">Create Case For Request Statement
              Copies</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCTransformRequestStatementCopiesDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">RequestStatementCopies_CreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">FeeReversalRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_fee_reversal.htm&amp;language=en_US" target="_blank">Fulfill FeeReversal</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCTransformFeeReversalDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FeeReversal_CreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">AddressUpdateRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_fin_acc_addr_update.htm&amp;language=en_US" target="_blank">Create Case For Financial Account Address
              Update</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCTransformAddressUpdateDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCAddressUpdate_CreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ReportCreditOrDebitCardRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_block_card.htm&amp;language=en_US" target="_blank">Create Case To Block Card</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCTransformReportAndReplaceCardDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">ReportLostCard_CreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">AccountClosureRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_acc_closure.htm&amp;language=en_US" target="_blank">Create Case for Account Closure</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCTransformAccountClosureDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">AccountClosure_CreateCase</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">ComplaintIntakeRequest</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_complaint.htm&amp;language=en_US" target="_blank">Create Case for Complaint</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">FSCTransformComplaintManagementDetailsToRequestPayload</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">FSCComplaint_CreateCase</p>
          </td>

        </tr>
      </tbody>
    </table>

## Subagents That Use Flows

The Payment Due Date Modification and Payment Deferral subagents create cases with flows instead of Data Mappers and Integration Procedures. These subagents are available only for Banking Service Employee Assistance in Slack.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Subagent</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Payment Due Date Modification</td><td class="slds-cell-wrap" style="vertical-align:top;">Create Payment Due Date Modification Case</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Payment Deferral</td><td class="slds-cell-wrap" style="vertical-align:top;">Process Payment Deferral Request</td></tr></tbody></table>