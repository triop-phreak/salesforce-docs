---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee7f9237960433a4a953a4e059d3410436a37897a8b6a2a6707e9b41c7398ebe
title: Set Up Integrations for Mobile Number Authentication with One-Time Password (OTP)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_for_mobile_one_time_password_otp_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_for_mobile_one_time_password_otp_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a5c5c20d5a545095ed4b1d7e76f79bfd4c0f8ca5eafc9d7d1b70e231ee8a39a
description: Set up integrations to confirm that the applicant’s phone number is active and under their control by sending a one-time password (OTP).
products:
  - Financial Services
release: "264"
---
# Set Up Integrations for Mobile Number Authentication with One-Time Password (OTP)

Set up integrations to confirm that the applicant’s phone number is active and under their control by sending a one-time password (OTP).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83321e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83321e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83321e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83321e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83321e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enterintegration definitions, and then select **Integration Definitions**.
2. To send the mobile OTP to the phone, create an integration definition.
    
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaMobileOTPIntegDef as the integration definition name.
    4. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to get an OTP for Aadhaar authentication.
    6. Select **DigitalLendingIndiaMobileOTPRequest** as the input processor.
    7. Turn on Integration Ochestrator.
    8. Select **IntegrationOrchestrationShowIntegTimelineDetails** as the Flexcard.
        
        Make sure to select a cloned and activated version of the Flexcard. This Flexcard shows the integration execution status and the request and response details.
    9. Select **Manual** as the integration execution mode.
    
    This integration definition is invoked by the DigitalLendingIndiaSendMobileOTP integration procedure from the DigitalLendingIndiaApplicationFormOnboarding and DigitalLendingIndiaAdditionalApplicantOnboarding Omniscripts. It is triggered when a user clicks the Verify Mobile button on the Omniscript.
    
    The DigitalLendingIndiaSendMobileOTP integration procedure calls the DigitalLendingIndiaTransformMobileOTPPayload data mapper.
    
    The DigitalLendingIndiaMobileOTPRequest input processor calls these data mappers.
    
    - DigitalLendingIndiaGetInitiatedPartyIdentity
    - DigitalLendingIndiaCreatePartyIdentityVerf
    - DigitalLendingIndiaTransformMobileOTPRequest
    
    To prepare the input in a format as expected by the external service API for sending the mobile OTP, configure the cloned copy of the DigitalLendingIndiaTransformMobileOTPRequest data mapper.
3. Save your changes and activate the integration definition.
4. To get the OTP sent to the mobile phone, create another integration definition.
    
    1. Select **External Services Defined** as the type.
    2. Enter DigitalLendingIndiaMobileStatusIntegDef as the integration definition name.
    3. For the external service, enter the name of the registered external service that you want to use to connect to an external API.
    4. For the action, select the method or the operation of the service provider API to be called to match the party profile address against the address in Aadhaar.
    5. Select **DigitalLendingIndiaMobileStatusRequest** as the input processor.
    6. Select **DigitalLendingIndiaMobileStatusResponse** as the output processor.
    
    This integration definition is invoked by the DigitalLendingIndia\_VerifyMobileOTPStatus integration procedure from the DigitalLendingIndiaApplicationFormOnboarding and DigitalLendingIndiaAdditionalApplicantOnboarding Omniscripts. It is triggered when a user clicks the Verify Mobile button on the Omniscript.
    
    The DigitalLendingIndia\_VerifyMobileOTPStatus integration procedure calls the DigitalLendingIndiaTransformMobileOTPStatusPayload data mapper.
    
    The DigitalLendingIndiaMobileStatusRequest input processor calls the DigitalLendingIndiaTransformMobileStatusRequest data mapper.
    
    To prepare the input in a format as expected by the external service API to get the mobile OTP sent to the mobile phone, configure the cloned copy of the DigitalLendingIndiaTransformMobileStatusRequest data mapper.
    
    The DigitalLendingIndiaMobileStatusResponse output processor calls these data mappers.
    
    - DigitalLendingIndiaGetPartyProfileAccount
    - DigitalLendingIndiaUpdateVIdEntities
5. To validate the OTP entered by the user, create another integration definition.
    
    1. Select **External Services Defined** as the type.
    2. Enter DigitalLendingIndiaMobileDetailIntegDef as the integration definition name.
    3. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    4. For action, select the method or the operation of the service provider API to be called to get an OTP for Aadhaar authentication.
    5. Select **DigitalLendingIndiaMobileDetailsRequest** as the input processor.
    
    This integration definition is invoked by the DigitalLendingIndia\_GetPersonalDetailsFromMobileNumber integration procedure from the DigitalLendingIndiaApplicationFormOnboarding and DigitalLendingIndiaAdditionalApplicantOnboarding Omniscripts. It is triggered when a user clicks the Get Details button on the Omniscript.
    
    The DigitalLendingIndia\_GetPersonalDetailsFromMobileNumber integration procedure calls the DigitalLendingIndiaGetPersDetailsFromMobNbrPayload data mapper.
    
    The DigitalLendingIndiaMobileDetailsRequest input processor calls the DigitalLendingIndiaTransformMobileDetailsRequest data mapper.
    
    To prepare the input in a format as expected by the external service API for validating the mobile OTP, configure the cloned copy of the DigitalLendingIndiaTransformMobileDetailsRequest data mapper.
6. Save your changes and activate the integration definition.