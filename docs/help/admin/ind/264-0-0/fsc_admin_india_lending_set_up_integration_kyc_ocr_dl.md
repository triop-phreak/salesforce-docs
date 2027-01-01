---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f750020d16728b593432c9417e57e55d58bf40e15d2661dccbd6d2cb9399cad1
title: Set Up an Integration for KYC OCR for Driving License (DL)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_kyc_ocr_dl.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_kyc_ocr_dl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e7d6a029370f5bacd80cdbbb8f9b534f6604857cf4a808e293511a5c0fe65b0
description: Set up an integration to perform Optical Character Recognition (OCR) on an uploaded Driving License. This process checks if the entered details match the document, then extracts and stores the information in the party profile.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for KYC OCR for Driving License (DL)

Set up an integration to perform Optical Character Recognition (OCR) on an uploaded Driving License. This process checks if the entered details match the document, then extracts and stores the information in the party profile.

### Required Editions

Available in: Lightning Experience in Professional, Enterprise, and Unlimited Editions that have Financial Services Cloud enabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d339817e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d339817e44 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d339817e44 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d339817e44 ">To create or update an Integration Procedure, Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d339817e44 ">
              <p>OmniStudio Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d339817e44 ">To create a stage management configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d339817e44 ">
              <p>Stage Management Design User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Stage Management User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Configure the integration definition with the following details:
    
    1. Select the type as **External Services Defined**.
    2. Enter the integration definition name as DigitalLendingIndiaDrivingLicenseKycOcrPlusIntegDef.
    3. For external service, enter the name of the registered external service you want to use.
    4. For action, select the service provider API method for performing OCR on a Driving License.
    5. Select the input processor as **DigitalLendingIndia\_KycOcrPlusRequest**.
    6. Select the output processor as **DigitalLendingIndia\_CreateDrivingLicenseKycOcrPlusResponse**.
    7. Turn on Integration Orchestrator.
    8. Select the **IntegrationOrchestrationShowIntegTimelineDetails** Flexcard. Make sure to select a cloned and activated version of the Flexcard. This Flexcard shows the integration execution status and the request and response details.
    
    Invocation Details
    
    This integration is a UI-Triggered Integration, typically invoked from an Omniscript DigitalLendingIndiaKycOCRFunctionality when a user uploads a Driving License and initiates a validation check. This Omniscript can be configured as a manual task within a stage like Document Validation in your Stage Management plan.
    
    This Omniscript DigitalLendingIndiaKycOCRFunctionality can also be repurposed by customizing and embedding it within Loan Intake Omniscript (DigitalLendingIndia\_ApplicationFormOnboarding)
    
    This handler processor DigitalLendingIndia\_InitiateKycOcrPlusForDrivingLicense calls this DigitalLendingIndiaDrivingLicenseKycOcrPlusIntegDef integration definition and the following data mappers:
    
    - DigitalLendingIndiaInitiateDrivingLicenseKycOcrPlusPayload
    - DigitalLendingIndiaGetDCIDocumentfromPartyProfile
    - DigitalLendingIndiaUpdatePANDocChkItm
    - DigitalLendingIndiaUpdateVerficationIdEntities
    
    Data Mapper Configuration
    
    The input processor DigitalLendingIndia\_KycOcrPlusRequest calls the following data mappers:
    
    - DigitalLendingIndiaGetDocumentKycOcrfromPartyProfile
    - DigitalLendingIndiaGetDocumentKycOcrfromContentDocument
    - DigitalLendingIndiaGetInitiatedPartyIdentity
    - DigitalLendingIndiaCreatePartyIdVerification
    
    The output processor DigitalLendingIndia\_CreateDrivingLicenseKycOcrPlusResponse calls the DigitalLendingIndiaGetPartyProfileAccount data mapper.
4. Save your changes and activate the integration definition.