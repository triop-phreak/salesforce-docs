---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64ed3153af78fac20eb660a0b21b86877bc46b0d296c298050ef816f9f9380b0
title: Set Up an Integration for Advanced Permanent Account Number (PAN) Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_advanced_permanent_account_number_pan_authentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_advanced_permanent_account_number_pan_authentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b06ac465ffc48fefe54f39fd2e349ff680dbedd5f546e0e3d0823696cac49f21
description: Set up an integration definition to validate the identity of a PAN holder by authenticating both the applicant’s photograph and PAN card image.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Advanced Permanent Account Number (PAN) Authentication

Set up an integration definition to validate the identity of a PAN holder by authenticating both the applicant’s photograph and PAN card image.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d130488e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130488e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130488e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130488e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130488e72 ">
              <p>OmniStudio Admin</p>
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
    3. Enter DigitalLendingIndiaPANAdvancedAuthIntegDef as the integration definition name.
    4. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to authenticate the validity and existence of PAN.
    6. Select **DigitalLendingIndia\_PANAdvancedAuthInput** as the input processor.
    7. Select **DigitalLendingIndia\_PANAdvancedAuthOutput** as the output processor.
    
    This integration definition is automatically invoked during the Identity Verification stage of the party profile record, provided a stage transition plan is configured for the party profile stages in Stage Management. See [Create a Stage Management Configuration for Party Profile Stages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_stage_management_configuration_for_party_profile_stages.htm&release=264.0.0&type=5 "Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of a party profile record in a loan origination workflow.").
    
    The DigitalLendingIndia\_PANAdvancedAuthInput input processor calls these Data Mappers.
    
    - DigitalLendingIndiaPANAdvancedAuth
    - DigitalLendingIndiaCreatePartyIdentityVerf
    - DigitalLendingIndiaGenPANAdvncdAuthRqstBody
    
    To prepare the input in a format as expected by the external service API, for verifying an applicant’s identity with the given photograph and PAN card image, configure the cloned copies of the DigitalLendingIndiaPANAdvancedAuth and DigitalLendingIndiaGenPANAdvncdAuthRqstBody Data Mappers.
    
    The DigitalLendingIndia\_PANAdvancedAuthOutput output processor calls these Data Mappers.
    
    - DigitalLendingIndiaGetPartyProfileAccount
    - DigitalLendingIndiaUpdateVIdEntities
    
    To handle the response from the external service API for an applicant’s identity verification using photograph and PAN card image, configure the cloned copies of the DigitalLendingIndiaGetPartyProfileAccount and DigitalLendingIndiaUpdateVIdEntities Data Mappers.
3. Save your changes and activate the integration definition.

#### See Also

- [Example: Stage Management Plan for Party Profile](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_party_profile.htm&release=264.0.0&type=5 "Define the stages for the Party Profile object. Use Stage Management to configure when and how you want a party profile record to move from one stage to another. Define the steps to be performed when a party profile record moves to a particular stage.")