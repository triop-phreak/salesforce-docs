---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ba4f6cc9e368e1e5a4d5b74f932224cc61629c1d87c019f2a10d02fdfc76adc
title: Set Up an Integration for Form-16 Extraction with OCR
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_lending_india_set_up_integration_for_form_16_ocr.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_lending_india_set_up_integration_for_form_16_ocr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a570669adac3508acf5848cfca08184a162df5e8e38c87258b0f088690fe17e
description: Set up an integration to validate the structure of the uploaded Form-16 and extract the income tax details from the uploaded Form-16 document and assess an applicant’s financial stability.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Form-16 Extraction with OCR

Set up an integration to validate the structure of the uploaded Form-16 and extract the income tax details from the uploaded Form-16 document and assess an applicant’s financial stability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d257529e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d257529e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d257529e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d257529e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d257529e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enterintegration definitions, and then select **Integration Definitions**.
2. To validate the PAN uploaded by the applicant, create an integration definition.
    
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaGetForm16DetailsIntegDef as the integration definition name.
    4. For the external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For the action, select the method or the operation of the service provider API to be called to match the address of the party profile with the address in Aadhaar.
    6. Select **DigitalLendingIndia\_PrepareForm16OCRInputDetails** as the input processor.
    
    This integration definition is invoked by the DigitalLendingIndia\_GetForm16Details integration procedure from the DigitalLendingIndiaApplicationFormOnboarding and DigitalLendingIndiaAdditionalApplicantOnboarding Omniscripts. It is triggered when a user clicks the Validate Form-16 button on the Omniscript.
    
    The DigitalLendingIndia\_GetForm16Details integration procedure calls the DigitalLendingIndiaValidateUserSelections data mapper.
    
    The DigitalLendingIndia\_PrepareForm16OCRInputDetails input processor calls the DigitalLendingIndiaGetDocumentOcrfromContentDocument data mapper.
3. Save your changes and activate the integration definition.