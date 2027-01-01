---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f166aa80a824df2580f881f99b8bb81528086941c5216962ad0da2847f453e34
title: Set Up an Integration for Form 16 Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_an_integration_for_form_16_authentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_an_integration_for_form_16_authentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e8aa124a7dc604274510691d368c5a6dadc7f323f478b001cae84c91fe15138
description: To authenticate the Form-16 document issued by the employer for tax deduction, set up an integration. This integration definition is automatically invoked when Appllicant moves from the Evaluation stage to the Document Validation stage.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Form 16 Authentication

To authenticate the Form-16 document issued by the employer for tax deduction, set up an integration. This integration definition is automatically invoked when Appllicant moves from the Evaluation stage to the Document Validation stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d333618e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d333618e60 ">To create integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d333618e60 ">IndustriesIntegrationFwk</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d333618e60 ">To create or update an integration procedure, Data Mapper, or
              Omniscript:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d333618e60 ">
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
    3. Enter DigitalLendingIndiaForm16AuthIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to authenticate the Form-16 document.
    6. Select **DigitalLendingIndia\_Form16AuthenticationRequest** as the input processor.
    7. Select **DigitalLendingIndia\_Form16AuthenticationResponse** as the output processor.
3. Save your changes, and activate the integration definition.
    
    The DigitalLendingIndia\_Form16AuthenticationRequest input processor calls the DigitalLendingIndiaTransformForm16AuthRequest data mapper.
    
    The DigitalLendingIndia\_Form16AuthenticationResponse output processor calls these data mappers.
    
    - DigitalLendingIndiaGetForm16DocChckItmDetails
    - DigitalLendingIndiaUpdateForm16DocChckItm
    - DigitalLendingIndiaTransformForm16AuthResponse

#### See Also

- [Example: Stage Management Plan for Applicant](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_applicant.htm&release=264.0.0&type=5 "Define the stages for the Applicant object. Use Stage Management to configure when and how you want an applicant record to move from one stage to another. Define the steps to be performed when an applicant record moves to a particular stage.")