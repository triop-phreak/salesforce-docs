---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ef86cb4f25b37b52361ef19f23f81a267b4fd937df3244a102029b5383ffbc5
title: Set Up an Integration for Cheque Optical Chracte Recognition (OCR)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_an_integration_for_cheque_ocr.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_an_integration_for_cheque_ocr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a69627729d9124c53874abdb36e678580ef5c7367103365638b0fe9c66c55f72
description: To extract the bank account and owner details from the copy of the post dated cheque uploaded during pre-disbursement operations process, set up an integration. This integration definition is automatically invoked when the Application Form moves from the Operations stage to the Book to Core stage.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Cheque Optical Chracte Recognition (OCR)

To extract the bank account and owner details from the copy of the post dated cheque uploaded during pre-disbursement operations process, set up an integration. This integration definition is automatically invoked when the Application Form moves from the Operations stage to the Book to Core stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179483e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179483e60 ">To create integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179483e60 ">IndustriesIntegrationFwk</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179483e60 ">To create or update an integration procedure, Data Mapper, or Omniscript:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179483e60 ">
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
    3. Enter DigitalLendingIndiaOCRChequeIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to get the bank account and owner details from the cheque.
    6. Select **DigitalLendingIndia\_OCRChequeRequest\_Procedure\_1** as the input processor.
    7. Select **DigitalLendingIndia\_OCRChequeResponse\_Procedure\_1** as the output processor.
3. Save your changes, and activate the integration definition.
    
    The DigitalLendingIndia\_OCRChequeRequest\_Procedure\_1 input processor calls these data mappers.
    
    - DigitalLendingIndiaGetPaymentmandate
    - DigitalLendingIndiaGetDocTypeAndCategoryForCheques
    - DigitalLendingIndiaExtractApplicantChequeDCI
    
    The DigitalLendingIndia\_OCRChequeResponse\_Procedure\_1 output processor calls the DigitalLendingIndiaUpdateDocCheckItemCheque data mapper.

#### See Also

- [Example: Stage Management Plan for Application Form](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_application_form.htm&release=264.0.0&type=5 "Define the stages for the Application Form object. Use Stage Management to configure when and how you want an application form record to move from one stage to another. Define the steps to be performed when an application form record moves to a particular stage.")