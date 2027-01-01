---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eea1970aaed602953ed5ddd7f7d61e2e34714f5ae3beb3cdbde6e8615bcc2178
title: Set Up an Integration for KYC OCR for Voter ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_kyc_ocr_voter_id.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_kyc_ocr_voter_id.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66d2ee6c8c325516d02ded876def43fe5a54c348d8aae6345d37fcbc17234fd0
description: Set up an integration to perform Optical Character Recognition (OCR) on an uploaded Voter ID document. This process validates the ID number against user input and extracts the details from the document into the respective fields of the party profile.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for KYC OCR for Voter ID

Set up an integration to perform Optical Character Recognition (OCR) on an uploaded Voter ID document. This process validates the ID number against user input and extracts the details from the document into the respective fields of the party profile.

### Required Editions

Available in: Lightning Experience in Professional, Enterprise, and Unlimited Editions that have Financial Services Cloud enabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d368353e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d368353e44 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d368353e44 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d368353e44 ">To create or update an Integration Procedure, Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d368353e44 ">
              <p>OmniStudio Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d368353e44 ">To create a stage management configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d368353e44 ">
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
    2. Enter the integration definition name as DigitalLendingIndiaVoterIdKycOcrPlusIntegDef.
    3. For external service, enter the name of the registered external service you want to use.
    4. For action, select the service provider API method to be called to perform OCR on the Voter ID.
    5. Select the input processor as **DigitalLendingIndia\_KycOcrPlusRequest**.
    6. Select the output processor as **DigitalLendingIndiaCreateVoterIdKycOcrPlusResponse**.
    7. Turn on Integration Orchestrator.
    8. Select the **IntegrationOrchestrationShowIntegTimelineDetails** Flexcard. Make sure to select a cloned and activated version of the Flexcard. This Flexcard shows the integration execution status and the request and response details.
    
    Invocation Details:
    
    This integration is a UI-Triggered Integration, typically invoked from an Omniscript DigitalLendingIndiaKycOCRFunctionality when a user uploads a Voter ID document and initiates a validation check. This Omniscript can be configured as a manual task within a stage like Document Validation in your Stage Management plan.
    
    This Omniscript DigitalLendingIndiaKycOCRFunctionality can also be repurposed by customizing and embedding it within Loan Intake Omniscript (DigitalLendingIndia\_ApplicationFormOnboarding)
    
    This handler processor DigitalLendingIndia\_InitiateKycOcrPlusForVoterId calls this DigitalLendingIndiaVoterIdKycOcrPlusIntegDef integration definition and the following data mappers:
    
    - DigitalLendingIndiaGetDCIDocumentfromPartyProfile
    - DigitalLendingIndiaInitiateVoterIdKycOcrPlusPayload
    - DigitalLendingIndiaUpdatePANDocChkItm
    - DigitalLendingIndiaUpdateVerficationIdEntities
    
    Data Mapper Configuration:
    
    The input processor DigitalLendingIndia\_KycOcrPlusRequest calls the following data mappers:
    
    - DigitalLendingIndiaGetDocumentKycOcrfromPartyProfile
    - DigitalLendingIndiaGetDocumentKycOcrfromContentDocument
    - DigitalLendingIndiaGetInitiatedPartyIdentity
    - DigitalLendingIndiaCreatePartyIdVerification
    
    The output processor DigitalLendingIndiaCreateVoterIdKycOcrPlusResponse calls the DigitalLendingIndiaGetPartyProfileAccount data mapper.
4. Save your changes and activate the integration definition.