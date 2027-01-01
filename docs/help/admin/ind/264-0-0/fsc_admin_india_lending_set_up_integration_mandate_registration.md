---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 691d08577493ef43fc4d9a71b39851fa5f41eec9b90b27ba170ef796c4773b3f
title: Set Up an Integration for Mandate Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_mandate_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_mandate_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f909c7d7cf8add7ab788ecfd6aa7759601e8a7bc85be54096124a5028917ca7e
description: Set up integration definitions to register a mandate. The applicant can then set up streamlined loan repayment methods. You can also set up definitions to check the registration status after the initiation of the mandate registration. Integration definitions create the mandate and send a link to authorize the mandate registration. These definitions can be invoked when the application form moves from Operations to Book to Core stage. The link for mandate authorization is sent to the primary applicant’s phone number or email address.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Mandate Registration

Set up integration definitions to register a mandate. The applicant can then set up streamlined loan repayment methods. You can also set up definitions to check the registration status after the initiation of the mandate registration. Integration definitions create the mandate and send a link to authorize the mandate registration. These definitions can be invoked when the application form moves from Operations to Book to Core stage. The link for mandate authorization is sent to the primary applicant’s phone number or email address.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115979e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115979e74 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115979e74 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115979e74 ">To create or update an integration procedure, data mapper, or Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115979e74 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

We recommend that you use the DigitallendingIndiaGetMandateStatus Omniscript as a reference. Enhance this integration to run in runtime by using asynchronous callback options (webhook) to receive the response in realtime.

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. To create a mandate and receive the mandate registration link when the chosen authentication mode is UPI, create an integration definition.
    
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaRegisterUPIMandateIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called for mandate registration through UPI.
    6. Select **DigitalLendingIndia\_UPIMandateRegistrationRequest** as the input processor.
    7. Select **DigitalLendingIndia\_UPIMandateRegistrationResponse** as the output processor.
    
    The DigitalLendingIndia\_UPIMandateRegistrationRequest input processor calls these Data Mappers.
    
    - DigitalLendingIndiaCreateUPIMandateRegistrationRequest
    - DigitalLendingIndiaUpdatePaymentMandateStatus
    
    The DigitalLendingIndia\_UPIMandateRegistrationResponse output processor calls these data mappers.
    
    - DigitalLendingIndiaUpdatePaymentMandateStatus
    - DigitalLendingIndiaTransformUPIMandateRegistrationResponse
3. Save your changes, and activate the integration definition.
4. To create a mandate and receive the mandate registration link when the chosen authentication modes are net banking, Aadhaar e-sign, or  physical signature, create another integration definition.
    
    1. Click **\+ New**.
    2. Select**External Services Defined** as the type.
    3. Enter DigitalLendingIndiaRegisterMandateIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called for mandate registration through net banking, Aadhaar e-sign, or physical signature mode.
    6. Select **DigitalLendingIndia\_MandateRegistrationRequest** as the input processor.
    7. Select **DigitalLendingIndia\_MandateRegistrationResponse**as the output processor.
    
    This integration definition is invoked by the DigitalLendingIndiaInitiateMandateRegistration integration procedure from the DigitallendingIndiaCreateMandate Omniscript. It's triggered when a user clicks **Register Mandate** in the Omniscript.
    
    The DigitalLendingIndia\_MandateRegistrationRequest input processor calls these data mappers.
    
    - DigitalLendingIndiaCreateMandateRegistrationRequest
    - DigitalLendingIndiaTransformMandateRegistrationRequest
    - DigitalLendingIndiaUpdatePaymentMandateStatus
    
    The DigitalLendingIndia\_MandateRegistrationResponse output processor calls these data mappers.
    
    - DigitalLendingIndiaUpdatePaymentMandateStatus
    - DigitalLendingIndiaTransformMandateRegistrationResponse
5. Save your changes, and activate the integration definition.
6. To check the status of the mandate registration, create an integration definition.
    
    1. Click **\+ New**
    2. Select**External Services Defined** as the type.
    3. Enter DigitalLendingIndiaGetMandateStatusIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to check the current status of the mandate registration.
    6. Select **DigitalLendingIndia\_GetMandateStatusRequest** as the input processor.
    7. Select **DigitalLendingIndia\_GetMandateStatusResponse** as the output processor.
    
    This integration procedure invokes the DigitalLendingIndiaGetMandateStatusIntegDef integration definition from the DigitalLendingIndiaGetMandateStatus Omniscript.
    
    The DigitalLendingIndia\_GetMandateStatusRequest input processor calls the DigitalLendingIndiaGetPaymentMandateDetails data mapper.
    
    The DigitalLendingIndia\_GetMandateStatusResponse output processor calls the DigitalLendingIndiaUpdatePaymentMandateStatus data mapper.
7. Save your changes, and activate the integration definition.