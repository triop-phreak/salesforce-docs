---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f871ecbb0998fc1a1f9e150a6a146319c1b29da68e2d30b3a4ced54ea61410f1
title: Set Up Integrations for eNACH Fee Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integrations_enach_fee_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integrations_enach_fee_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df608f3943dbcbd0329d91357370ff5de57a686675b6117839bbdaf6b10ff8d1
description: To manage eNACH fee payments, you need to set up two related integrations. The first integration automatically initiates a debit request for an origination fee or a processing fee and can be integrated at any point in the loan journey. For example, it can be configured to run when the loan application moves to the final stage (from Operations to Book to Core stage). The second integration retrieves the status of the debit request to confirm if the payment was successful.
products:
  - Financial Services
release: "264"
---
# Set Up Integrations for eNACH Fee Payments

To manage eNACH fee payments, you need to set up two related integrations. The first integration automatically initiates a debit request for an origination fee or a processing fee and can be integrated at any point in the loan journey. For example, it can be configured to run when the loan application moves to the final stage (from Operations to Book to Core stage). The second integration retrieves the status of the debit request to confirm if the payment was successful.

### Required Editions

Available in: Lightning Experience in Professional, Enterprise, and Unlimited Editions that have Financial Services Cloud enabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129680e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129680e44 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129680e44 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129680e44 ">To create or update an Integration Procedure, Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129680e44 ">
              <p>OmniStudio Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129680e44 ">To create a stage management configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129680e44 ">
              <p>Stage Management Design User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Stage Management User</p>
            </td>

          </tr>
        </tbody>
      </table>

Integration to Initiate the Debit Request

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
    
    This integration automatically triggers a fee payment debit request. For this automation to work, you must configure Stage Management to invoke the integration when an Application Form’s stage is updated (for example, from Operations to Book to Core stage).
2. Click **\+ New**.
3. Configure the integration definition with the following details:
    
    1. Select the type as **External Services Defined**.
    2. Enter the integration definition name as DigitalLendingIndiaEnachFeePaymentIntegDef.
    3. For external service, enter the name of the registered external service you want to use.
    4. For action, select the service provider API method to be called to initiate the eNACH debit.
    5. Select the input processor as **DigitalLendingIndia\_EnachFeePaymentRequest**.
    6. Select the output processor as **DigitalLendingIndia\_EnachFeePaymentResponse**.
    7. Turn on Integration Orchestrator.
    8. Select **IntegrationOrchestrationShowIntegTimelineDetails** as the FlexCard.
        
        Make sure that you’ve selected a cloned and activated version of the FlexCard. This FlexCard shows the integration execution status and the request and response details.
    9. Select **Automatic** as the integration execution mode.
    
    Invocation Details:
    
    To configure the trigger, add this integration definition as an auto-launched step to a stage transition in your Application Form’s Stage Management plan. In the standard configuration, it’s invoked when the record moves from the Operations to the Book to Core stage. For more details on configuring stages, see Stage Management for Application Form.
    
    This integration is invoked by the DigitalLendingIndia\_InitiateEnachFeePaymentDebitRequest integration procedure from the DigitalLendingIndia\_AddFeePaymentDetails OmniScript. This OmniScript is designed to be launched as a manual task from the Record Stage Overview component during a relevant stage of the Application Form, such as Operations to Book to core.
    
    The handler processor DigitalLendingIndia\_AddFeePaymentDetails calls the DigitalLendingIndiaEnachFeePaymentIntegDef integration definition and the following data mapper:
    
    DigitalLendingIndiaUpiFeePaymentPayload Data Mapper Configuration:
    
    The input processor DigitalLendingIndia\_EnachFeePaymentRequest calls the following data mappers to prepare the request:
    
    - DigitalLendingIndiaUpiFeePaymentRequest
    
    The output processor DigitalLendingIndia\_EnachFeePaymentResponse calls the following data mappers to handle the response:
    
    - DigitalLendingIndiaUpdatePaymentMandateStatus
    - DigitalLendingIndiaTfrmEnachFeePaymentResponse
4. Save your changes and activate the integration definition.

Integration to Get Debit Request Status

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
    
    This integration allows a user to check the status of a debit request that was initiated by the process described earlier.
2. Click **\+ New**.
3. Configure the integration definition with the following details:
    
    1. Select the type as **External Services Defined**.
    2. Enter the integration definition name as DigitalLendingIndiaGetEnachFeePaymentStatusIntegDef.
    3. For external service, enter the name of the registered external service you want to use.
    4. For action, select the service provider API method to be called to get the eNACH debit status.
    5. Select the input processor as **DigitalLendingIndia\_GetEnachFeePaymentStatusRequest**.
    6. Select the output processor as **DigitalLendingIndia\_GetEnachFeePaymentStatusResponse**.
    7. Turn on Integration Orchestrator.
    8. Select **IntegrationOrchestrationShowIntegTimelineDetails** as the FlexCard.
        
        Make sure that you’ve selected a cloned and activated version of the FlexCard. This FlexCard shows the integration execution status and the request and response details.
    9. Select **Automatic** as the integration execution mode.
    
    Invocation Details:
    
    This integration is invoked by the DigitalLendingIndia\_GetEnachFeePaymentStatus integration procedure, which is called from the DigitalLendingIndia\_GetFeePaymentStatusOmniscript. This OmniScript is placed on the Payment Mandate record page.
    
    The handler processor DigitalLendingIndia\_InitiateGetEnachFeePaymentStatus calls the DigitalLendingIndiaGetEnachFeePaymentStatusIntegDef integration definition and the following Data Mapper:
    
    DigitalLendingIndiaGetCustomerPaymentmandateDetailsData Mapper Configuration:
    
    The input processor DigitalLendingIndia\_GetEnachFeePaymentStatusRequest calls the DigitalLendingIndia\_GetEnachFeePaymentStatusRequest DigitalLendingIndiaSetEnachTransactionIdToPayload data mapper.
    
    The output processor DigitalLendingIndia\_GetEnachFeePaymentStatusResponse calls the following data mappers:
    
    - DigitalLendingIndiaUpdatePaymentMandateStatus
    - DigitalLendingIndiaTfrmEnachFeePaymentResponse
4. Save your changes and activate the integration definition.

#### See Also

- [Example: Stage Management Plan for Application Form](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_application_form.htm&release=264.0.0&type=5 "Define the stages for the Application Form object. Use Stage Management to configure when and how you want an application form record to move from one stage to another. Define the steps to be performed when an application form record moves to a particular stage.")