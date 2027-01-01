---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6af77f3ee6a3abd78a62039ca71b66fcb2570069c6f84661a41b26049e056916
title: Set up an integration for Vehicle Registration Certificate (RC) Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_lending_india_set_up_an_integration_for_vehicle_registration_certificate_rc_authentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_lending_india_set_up_an_integration_for_vehicle_registration_certificate_rc_authentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 400c5efa9d61f5a7a8d4296eea7c7739db1e86a83997e3f7361960ed85aa2ce6
description: Set up an integration to confirm the ownership and vehicle details by verifying the applicant’s vehicle registration number.
products:
  - Financial Services
release: "264"
---
# Set up an integration for Vehicle Registration Certificate (RC) Authentication

Set up an integration to confirm the ownership and vehicle details by verifying the applicant’s vehicle registration number.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d267200e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d267200e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d267200e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d267200e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d267200e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enterintegration definitions, and then select **Integration Definitions**.
2. Create an integration definition.
    
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaRCAdvancedIntegDefas the integration definition name.
    4. For the external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For the action, select the method or the operation of the service provider API to be called to match the address of the party profile with the address in Aadhaar.
    6. Select **DigitalLendingIndia\_RCAdvancedInput** as the input processor.
    
    This integration definition is automatically invoked during the Detailed Data Entry (DDE) stage of the application form, provided a stage transition plan is configured for the application form record stages in Stage Management. See [Create a Stage Management Configuration for Application Form Record Stages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_flows_and_integrations_in_stage_management.htm&release=264.0.0&type=5 "Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of an application form record in a loan origination workflow."). Here, the application form product type is Auto Loan Four Wheeler.
    
    The DigitalLendingIndia\_RCAdvancedInput input processor calls the DigitalLendingIndiaGetRCAdvancedRequestBody data mapper.
3. Save your changes and activate the integration definition.

#### See Also

- [Example: Stage Management Plan for Application Form](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_application_form.htm&release=264.0.0&type=5 "Define the stages for the Application Form object. Use Stage Management to configure when and how you want an application form record to move from one stage to another. Define the steps to be performed when an application form record moves to a particular stage.")