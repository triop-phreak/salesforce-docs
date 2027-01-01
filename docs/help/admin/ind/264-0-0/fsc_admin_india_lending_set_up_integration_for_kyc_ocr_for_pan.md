---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08fb06090349520159a4b2dc0de3ef227c21c7514ad1a6c20a02a8af73edfc09
title: Set Up an Integration to Initiate KYC for PAN with OCR
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_for_kyc_ocr_for_pan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_for_kyc_ocr_for_pan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 451f5f36e6f4333a188f5fb943ffab32e6fe19fd8d8cdd134154439d6c365032
description: Set up an integration to check if your loan applicants have uploaded a structurally valid PAN card, and then extract the PAN card details.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration to Initiate KYC for PAN with OCR

Set up an integration to check if your loan applicants have uploaded a structurally valid PAN card, and then extract the PAN card details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d256195e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d256195e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d256195e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d256195e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d256195e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. To validate the PAN uploaded by the applicant, create an integration definition.
    
    1. Click**\+ New**.
    2. Select**External Services Defined**as the type.
    3. EnterDigitalLendingIndiaKycOcrPlusIntegDef as the integration definition name.
    4. For the external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For the action, select the method or the operation of the service provider API to be called to match the address of the party profile with the address in Aadhaar.
    6. Select **DigitalLendingIndia\_KycOcrPlusRequest** as the input processor.
    7. Select **DigitalLendingIndia\_KycOcrPlusResponse**as the output processor.
    8. Turn on Integration Ochestrator.
    9. Select**IntegrationOrchestrationShowIntegTimelineDetails**as the Flexcard.
        
        Make sure to select a cloned and activated version of the Flexcard. This Flexcard shows the integration execution status and the request and response details.
    10. Select**Automatic** as the integration execution mode.
    
    This integration definition is invoked by the DigitalLendingIndia\_InitiateKycOcrPlusPanId integration procedure from the DigitalLendingIndiaApplicationFormOnboarding and DigitalLendingIndiaAdditionalApplicantOnboarding Omniscripts. It is triggered when a user clicks the Validate PAN button on the Omniscript.
    
    The DigitalLendingIndia\_InitiateKycOcrPlusPanId integration procedure calls these data mappers.
    
    - DigitalLendingIndiaSetPartyProfiletoPayload
    - DigitalLendingIndiaGetIdentityProofContentDocumentId
    
    The DigitalLendingIndia\_KycOcrPlusRequest input processor calls these Data Mappers.
    
    - DigitalLendingIndiaGetDocumentKycOcrfromContentDocument
    - DigitalLendingIndiaGetInitiatedPartyIdentity
    - DigitalLendingIndiaCreatePartyIdVerification
    
    The DigitalLendingIndia\_KycOcrPlusResponse output processor calls these Data Mappers.
    
    - DigitalLendingIndiaTransformKycOcrPlusResponse
    - DigitalLendingIndiaGetPartyProfileAccount
    - DigitalLendingIndiaUpdateVerficationIdEntities
    - DigitalLendingIndiaGetPANDocument
    - DigitalLendingIndiaUpdatePANDocChkItm
    
    To handle the response from the external service API to validate the PAN, configure the cloned copy of the DigitalLendingIndiaTransformKycOcrPlusResponse data mapper.
3. Save your changes and activate the integration definition.