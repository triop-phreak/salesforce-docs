---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40115110354cfe6498b912525ed044c57aba9bfcc2d9e7788cebdad66c5ea86f
title: Set Up an Integration to Send for ESign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_an_integration_for_send_for_esign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_an_integration_for_send_for_esign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 053e9edc9080f6fbba1ec6692e121104dd7d5e605da4792031f645d472996729
description: To generate a unique link to e-sign the uploaded document and send the link to the applicant by email or SMS, set up an integration. This integration definition is automatically invoked when the Application Form moves from the Operations stage to the Book to Core stage
products:
  - Financial Services
release: "264"
---
# Set Up an Integration to Send for ESign

To generate a unique link to e-sign the uploaded document and send the link to the applicant by email or SMS, set up an integration. This integration definition is automatically invoked when the Application Form moves from the Operations stage to the Book to Core stage

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d202079e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d202079e60 ">To create integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d202079e60 ">IndustriesIntegrationFwk</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d202079e60 ">To create or update an integration definition, Data Mapper, or Omniscript:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d202079e60 ">
              <p>OmniStudio Admin permission
                set</p>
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
    3. Enter DigitalLendingIndiaESignSessionIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to generate a unique link for ESign.
    6. Select **DigitalLendingIndia\_ESignRequest** as the input processor.
    
    The DigitalLendingIndia\_ESignRequest input processor calls the DigitalLendingIndiaGetDocumentEsignFromContentDoc Data Mapper.
3. Save your changes, and activate the integration definition.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Make sure that the applicant’s Party Profile mobile, name, and phone number are mentioned on the application form before the credit processing agent or the operations officer sends the document for e-sign.

#### See Also

- [Example: Stage Management Plan for Application Form](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_application_form.htm&release=264.0.0&type=5 "Define the stages for the Application Form object. Use Stage Management to configure when and how you want an application form record to move from one stage to another. Define the steps to be performed when an application form record moves to a particular stage.")