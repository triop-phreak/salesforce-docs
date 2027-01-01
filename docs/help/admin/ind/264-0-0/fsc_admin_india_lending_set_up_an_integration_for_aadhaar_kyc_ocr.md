---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fd285275022a52b40a0204f53dabb134bcc85a7150146de552b7dfb15b964c5
title: Set Up an Integration for Aadhaar KYC Optical Character Recognition (OCR)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_an_integration_for_aadhaar_kyc_ocr.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_an_integration_for_aadhaar_kyc_ocr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3de1acb972fe3dde4d4a6db873ca48f5460eade51b75b165c73df15b59b48bb0
description: To verify if a structurally valid Aadhaar card was uploaded, set up an integration.This integration procedure invokes the DigitalLendingIndiaAadhaarKycOcrPlusIntegDef integration definition from the DigitalLendingIndiaMaskedAadhaarOCR Omniscript. It is triggered when a user clicks Mask aadhaar in the Omniscript.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Aadhaar KYC Optical Character Recognition (OCR)

To verify if a structurally valid Aadhaar card was uploaded, set up an integration.This integration procedure invokes the DigitalLendingIndiaAadhaarKycOcrPlusIntegDef integration definition from the DigitalLendingIndiaMaskedAadhaarOCR Omniscript. It is triggered when a user clicks Mask aadhaar in the Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d355465e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d355465e60 ">To create integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d355465e60 ">IndustriesIntegrationFwk</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d355465e60 ">To create or update an integration procedure, Data Mapper, or Omniscript:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d355465e60 ">
              <p>OmniStudio Admin permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. Create an integration definition.
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaAadhaarKycOcrPlusIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to structurally validate the Aadhaar.
    6. Select **DigitalLendingIndia\_AadhaarKycOcrPlusRequest\_Procedure** as the input processor.
    7. Select **DigitalLendingIndia\_AadhaarKycOcrPlusResponse\_Procedure** as the output processor.
3. Save your changes, and activate the integration definition.
    
    The DigitalLendingIndiaInitiateAadhaarKycOcrPlusId integration procedure calls these data mappers.
    
    - DigitalLendingIndiaGetAadhaarIdentityProofContentDocumentId
    - DigitalLendingIndiaCreateAadhaarDocChkItm
    
    To handle the response from the external service API to validate the Aadhar, configure a cloned copy of the DigitalLendingIndiaGetAadhaarIdentityProofContentDocumentId data mapper.