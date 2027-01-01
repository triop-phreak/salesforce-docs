---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 851e080697aabed0b70220707fe45587af2df4df95ee9d61eba2922f9946bdb9
title: Set Up an Integration to Send for EStamp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_an_integration_for_send_for_estamp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_an_integration_for_send_for_estamp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 499d35f2ee1ff3e85f05c0be65c3c5389c66307de1abd9dc1b43e858e3de852f
description: To generate a unique link to e-stamp the uploaded document and send the link to the applicant by email or SMS, set up the DigitalLendingIndiaESignSessionIntegDef integration. This integration definition is automatically invoked when the Application Form moves from the Operations stage to the Book to Core stage.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration to Send for EStamp

To generate a unique link to e-stamp the uploaded document and send the link to the applicant by email or SMS, set up the DigitalLendingIndiaESignSessionIntegDef integration. This integration definition is automatically invoked when the Application Form moves from the Operations stage to the Book to Core stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121968e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121968e60 ">To create integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121968e60 ">IndustriesIntegrationFwk</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121968e60 ">To create or update an integration procedure, Data Mapper, or
              Omniscript:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121968e60 ">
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
    3. Enter DigitalLendingIndiaESignSessionIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to generate a unique link for EStamp.
    6. Select **DigitalLendingIndia\_EStampRequest** as the input processor.
3. Save your changes, and activate the integration definition.
    
    The DigitalLendingIndia\_ESignRequest input processor calls the DigitalLendingIndia\_EStampRequest data mapper.

#### See Also

- [Example: Stage Management Plan for Application Form](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_application_form.htm&release=264.0.0&type=5 "Define the stages for the Application Form object. Use Stage Management to configure when and how you want an application form record to move from one stage to another. Define the steps to be performed when an application form record moves to a particular stage.")