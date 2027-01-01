---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e386dab6854e07f63408cea35fe44a512936d6e9e14351fd05f2d5ae3224149c
title: Prepare Integration Procedures and Data Mappers for Loan-Related Integrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_activate_integration_procedures_for_integrations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_integration_procedures_for_integrations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01532bbdc19791cbbc5e64feaca9b51796815c7107b8ac350930db08eeb37241
description: Create a version of the prebuilt integration procedures that are used as input processors and output processors in integration definitions. Clone the Omnistudio Data Mappers that are associated with these integration procedures. Configure the cloned Data Mappers to meet the specific API requirements of the external service that you’re integrating with, and then reference the configured Data Mappers in the new version of the integration procedures.
products:
  - Financial Services
release: "264"
---
# Prepare Integration Procedures and Data Mappers for Loan-Related Integrations

Create a version of the prebuilt integration procedures that are used as input processors and output processors in integration definitions. Clone the Omnistudio Data Mappers that are associated with these integration procedures. Configure the cloned Data Mappers to meet the specific API requirements of the external service that you’re integrating with, and then reference the configured Data Mappers in the new version of the integration procedures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128216e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128216e72 ">To update Integration Procedures and Data Mappers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128216e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending
                India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Omnistudio**.
2. In the OmniStudio app, from the navigation bar, select **Omnistudio Integration Procedures**.
3. Find and select each of these integration procedures and create a version of it.
    
    - DigitalLendingIndia\_PANAuthenticationRequest
    - DigitalLendingIndia\_PANAuthenticationResponse
    - DigitalLendingIndia\_PANAdvancedAuthInput
    - DigitalLendingIndia\_PANAdvancedAuthOutput
    - DigitalLendingIndia\_EBillAuthRequest
    - DigitalLendingIndia\_EBillAuthResponse
    - DigitalLendingIndia\_InitiateNameMatchRequest
    - DigitalLendingIndia\_InitiateNameMatchResponse
    - DigitalLendingIndia\_AddressMatchRequest
    - DigitalLendingIndia\_AddressMatchResponse
    - DigitalLendingIndiaVideoKYCGenSessionTknInput
    - DigitalLendingIndiaVKYCAddNewCustomerInput
    - DigitalLendingIndiaVideoKYCGenCustTokenInput
    - DigitalLendingIndiaVideoKYCGenWebLinkInput
    - DigitalLendingIndiaAMLRequest
    - DigitalLendingIndiaAMLResponse
    - DigitalLendingIndiaEmploymentInformationRequest
    - DigitalLendingIndiaScreeningResponse
    - DigitalLendingIndiaVideoPDGenerateSessionTokenInput
    - DigitalLendingIndiaPrepareApplntDetailsForVideoPD
    - DigitalLendingIndiaPrepareWebLinkDetailsVideoPD
    - DigitalLendingIndiaIntegInputIFSCCodeCheck
    - DigitalLendingIndiaBankAccRequest
    - DigitalLendingIndiaBankAccResponse
    - DigitalLendingIndia\_KycOcrPlusRequest
    - DigitalLendingIndia\_KycOcrPlusResponse
    - DigitalLendingIndiaMobileOTPRequest
    - DigitalLendingIndiaEmailAuthAdvancedInput
    - DigitalLendingIndiaEmailAuthAdvancedOutput
    - DigitalLendingIndia\_FaceMatchRequest
    - DigitalLendingIndia\_FaceMatchResponse
    - DigitalLendingIndiaITRRequest
    - DigitalLendingIndia\_PrepareForm16OCRInputDetails
    - DigitalLendingIndia\_EmailFraudCheckInput
    - DigitalLendingIndia\_EmailFraudCheckOutput
    - DigitalLendingIndia\_RCAdvancedInput
    - DigitalLendingIndia\_PropertyTaxVerifyInput
    - DigitalLendingIndia\_AadhaarKycOcrPlusRequest\_Procedure
    - DigitalLendingIndia\_AadhaarKycOcrPlusResponse\_Procedure
    - DigitalLendingIndia\_ESignRequest
    - DigitalLendingIndia\_GetEsignDocumentStatusRequest
    - DigitalLendingIndia\_GetEsignDocumentStatusResponse
    - DigitalLendingIndia\_EStampRequest
    - DigitalLendingIndia\_GetEstampDocumentStatusRequest
    - DigitalLendingIndia\_GetEstampDocumentStatusResponse
    - DigitalLendingIndia\_PANProfileRequest\_Procedure\_1
    - DigitalLendingIndia\_PANProfileResponse\_Procedure\_1
    - DigitalLendingIndia\_OCRChequeRequest\_Procedure\_1
    - DigitalLendingIndia\_OCRChequeResponse\_Procedure\_1
    - DigitalLendingIndiaEmployerSearchRequest
    - DigitalLendingIndiaEmployeeSearchRequest
    - DigitalLendingIndia\_Form16AuthenticationRequest
    - DigitalLendingIndia\_Form16AuthenticationResponse
    - DigitalLendingIndia\_LivenessStatusRequest
    - DigitalLendingIndia\_LivenessStatusResponse
    - DigitalLendingIndia\_UPIMandateRegistrationRequest
    - DigitalLendingIndia\_UPIMandateRegistrationResponse
    - DigitalLendingIndia\_MandateRegistrationRequest
    - DigitalLendingIndia\_MandateRegistrationResponse
    - DigitalLendingIndia\_GetMandateStatusRequest
    - DigitalLendingIndia\_GetMandateStatusResponse
    - DigitalLendingIndia\_UpiFeePaymentRequest
    - DigitalLendingIndia\_UpiFeePaymentResponse
    - DigitalLendingIndia\_GetUpiFeePaymentStatusRequest
    - DigitalLendingIndia\_GetUpiFeePaymentStatusResponse
4. Save your changes and activate the integration procedures.
5. In the OmniStudio app, from the navigation bar, select **Omnistudio Data Mappers**.
6. Find and select each of these Data Mappers and create a version of it.
    
    - DigitalLendingIndiaCustomerTokenGenPayload
    - DigitalLendingIndiaVideoKYCGenAddNewCustomerRequest
    - DigitalLendingIndiaCustomerTokenGenPayload
    - DigitalLendingIndiaVideoKYCGenCustTokenInput
    - DigitalLendingIndiaVideosKYCWebLinkGenPayload
    - DigitalLendingIndiagIndiaVideoKYCGenWebLinkRqst
    - DigitalLendingIndiaTransformAMLRequest
    - DigitalLendingIndiaTransformEmploymentVerfRqst
    - DigitalLendingIndiaUpdatePersonEmployment
    - DigitalLendingIndiaVideoPDGenerateSessionTokenInput
    - DigitalLendingIndiaAddNewCustomerGeneratePayload
    - DigitalLendingIndiaGetApplicantInfo
    - DigitalLendingIndiaCustomerTokenGenPayload
    - DigitalLendingIndiaGenCustomerTokenRqst
    - DigitalLendingIndiaVideosKYCWebLinkGenPayload
    - DigitalLendingIndiaVideoKYCGenWebLinkRqst
    - DigitalLendingIndiaIFSCCodeRequest
    - DigitalLendingIndiaGetPymtMandate
    - DigitalLendingIndiaUpdatePaymentMandate
    - DigitalLendingIndiaTransformKycOcrPlusResponse
    - DigitalLendingIndiaTransformMobileOTPRequest
    - DigitalLendingIndiaTransformMobileStatusRequest
    - DigitalLendingIndiaTransformMobileDetailsRequest
    - DigitalLendingIndiaTransformFaceMatchResponse
    - DigitalLendingIndiaGetAadhaarIdentityProofContentDocumentId
    - DigitalLendingIndiaGenPANAdvncdAuthRqstBody
7. Save your changes and activate the Data Mappers.