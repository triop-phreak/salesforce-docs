---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6287c4e4d523f4513b76b43fddda19de62e5a80ba6f2cdc86f08e13cdcab4db9
title: Set Up an Integration UPI Debit Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_upi_debit_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_upi_debit_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e0d1867b0f516d729abf12bf003c9f8d467d4476f440124ded3a1c830d27aa2
description: To initiate a UPI debit request for an origination fee or a processing fee from the applicant’s account, create an integration definition. Initiate this request when the mandate is registered through the applicant’s UPI. To get the status of the UPI debit request after the initiation, create another integration definition. The integration definition for creating a UPI debit request is automatically invoked when the Application Form moves from Operations to Book to Core stage.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration UPI Debit Request

To initiate a UPI debit request for an origination fee or a processing fee from the applicant’s account, create an integration definition. Initiate this request when the mandate is registered through the applicant’s UPI. To get the status of the UPI debit request after the initiation, create another integration definition. The integration definition for creating a UPI debit request is automatically invoked when the Application Form moves from Operations to Book to Core stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d143918e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d143918e74 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143918e74 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d143918e74 ">To create or update an integration procedure, data mapper, or Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143918e74 ">
              <p>Omnistudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

We recommend that you create an integration for UPI Debit Request after the [mandate is registered with UPI as the authentication mode](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_mandate_registration.htm&release=264.0.0&type=5 "Set up integration definitions to register a mandate. The applicant can then set up streamlined loan repayment methods. You can also set up definitions to check the registration status after the initiation of the mandate registration. Integration definitions create the mandate and send a link to authorize the mandate registration. These definitions can be invoked when the application form moves from Operations to Book to Core stage. The link for mandate authorization is sent to the primary applicant’s phone number or email address.").

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. To initiate a debit request, create an integration definition.
    
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaUpiFeePaymentIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to send a debit request to the applicant’s bank account on behalf of the lender.
        
        The maximum amount to be debited depends on the mandate amount which was confirmed at the time of mandate registration.
    6. Select **DigitalLendingIndia\_UpiFeePaymentRequest** as the input processor.
    7. Select **DigitalLendingIndia\_UpiFeePaymentResponse** as the output processor.
    
    The DigitalLendingIndia\_UpiFeePaymentRequest input processor calls the DigitalLendingIndiaUpiFeePaymentRequest data mapper.
    
    The DigitalLendingIndia\_UpiFeePaymentResponse output processor calls these data mappers.
    
    - DigitalLendingIndiaUpdatePaymentMandateStatus
    - DigitalLendingIndiaTransformUpiFeePaymentResponse
3. Save your changes, and activate the integration definition.
4. To get the status of the UPI debit request, create another integration definition.
    
    We recommend that you use the DigitalLendingIndiaGetUPIFeePaymentStatus Omniscript as a reference. Enhance this integration to run in runtime by using asynchronous callback options (webhook) to receive the response in realtime.
    
    1. Click **\+ New**
    2. Select**External Services Defined** as the type.
    3. Enter DigitalLendingIndiaUpiFeePaymentStatusIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to check the status of the debit request.
    6. Select **DigitalLendingIndia\_GetUpiFeePaymentStatusRequest** as the input processor.
    7. Select **DigitalLendingIndia\_GetUpiFeePaymentStatusResponse**as the output processor.
    
    This integration procedure invokes the DigitalLendingIndiaUpiFeePaymentStatusIntegDef integration definition from the DigitalLendingIndiaGetUPIFeePaymentStatus Omniscript.
    
    The DigitalLendingIndia\_GetUpiFeePaymentStatusRequest input processor calls the DigitalLendingIndiaGetUpiFeePaymentStatusRequest data mapper.
    
    The DigitalLendingIndia\_GetUpiFeePaymentStatusResponse output processor calls these data mappers.
    
    - DigitalLendingIndiaUpdatePaymentMandateStatus
    - DigitalLendingIndiaTransformUpiFeePaymentStatusResponse
5. Save your changes, and activate the integration definition.