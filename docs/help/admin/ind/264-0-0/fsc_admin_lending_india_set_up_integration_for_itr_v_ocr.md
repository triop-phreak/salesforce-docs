---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 634720f202ee65e7d85375367725e578796bd6c0c55f2e6d14b0ef56631787a2
title: Set Up an Integration for ITR-V Form Extraction with Optical Character Recognition (OCR)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_lending_india_set_up_integration_for_itr_v_ocr.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_lending_india_set_up_integration_for_itr_v_ocr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40f93a2440d37abb7503bfae081574dac8e0750a5debbb67b51caf4c16770b6e
description: Set up an integration to validate the the uploaded ITR-V form and verify an applicant’s declared income by extracting the income tax return details from the uploaded ITR-V document.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for ITR-V Form Extraction with Optical Character Recognition (OCR)

Set up an integration to validate the the uploaded ITR-V form and verify an applicant’s declared income by extracting the income tax return details from the uploaded ITR-V document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d285807e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d285807e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d285807e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d285807e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d285807e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enterintegration definitions, and then select **Integration Definitions**.
2. To validate the PAN uploaded by the applicant, create an integration definition.
    
    1. Click**\+ New**.
    2. Select**External Services Defined** as the type.
    3. Enter DigitalLendingIndiaITROCR as the integration definition name.
    4. For the external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For the action, select the method or the operation of the service provider API to be called to match the address of the party profile with the address in Aadhaar.
    6. Select **DigitalLendingIndiaITRRequest** as the input processor.
    
    This integration definition is invoked by the DigitalLendingIndiaExecuteITROCR integration procedure from the DigitalLendingIndiaApplicationFormOnboarding and DigitalLendingIndiaAdditionalApplicantOnboarding Omniscripts. It is triggered when a user clicks the Validate ITR-V button on the Omniscript.
    
    The DigitalLendingIndiaExecuteITROCR integration procedure calls the DigitalLendingIndiaValidateUserSelections data mapper.
    
    The DigitalLendingIndiaITRRequest input processor calls the DigitalLendingIndiaGetDocumentOcrfromContentDocument data mapper.
3. Save your changes and activate the integration definition.