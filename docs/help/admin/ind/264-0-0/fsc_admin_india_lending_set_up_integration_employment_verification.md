---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef6c7d6b09e1f34655c1fd41e9685da8ab7099f235e72c8f8d9fce8310fe0d91
title: Set Up an Integration for Employment Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_employment_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_employment_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67378927b425c3549aa720aa2fcf7b5cea1a1edc0d83431bfd89a006d3e68b8e
description: Set up an integration to verify the employment details provided by your loan applicants.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Employment Verification

Set up an integration to verify the employment details provided by your loan applicants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d213782e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213782e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213782e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213782e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213782e72 ">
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
    3. Enter DigitalLendingIndiaEmploymentVerificationIntegDef as the integration definition name.
    4. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to run the employment verification.
    6. Select **DigitalLendingIndiaEmploymentInformationRequest** as the input processor.
    7. Select **DigitalLendingIndiaScreeningResponse** as the output processor.
    8. Turn on Integration Ochestrator.
    9. Select the **IntegrationOrchestrationShowIntegTimelineDetails** Flexcard.
        
        Make sure to select a cloned and activated version of the Flexcard. This Flexcard shows the integration execution status and the request and response details.
    10. Select **Automatic** as the integration execution mode.
    
    This integration definition is automatically invoked during the Evaluation stage of the applicant record, provided a stage transition plan is configured for the applicant record stages in Stage Management. See [Create a Stage Management Configuration for Applicant Stages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_stage_management_configuration_for_applicant_stages.htm&release=264.0.0&type=5 "Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of an applicant record in a loan origination workflow.").
    
    The DigitalLendingIndiaAMLRequest input processor calls these Data Mappers.
    
    - DigitalLendingIndiaGetEmploymentDetails
    - DigitalLendingIndiaCreatePartyScreening
    - DigitalLendingIndiaTransformEmploymentVerfRqst
    
    To prepare the input in a format as expected by the external service API for verifying the applicant’s employment details, configure the cloned copy of the DigitalLendingIndiaTransformEmploymentVerfRqst Data Mapper.
    
    The DigitalLendingIndiaAMLResponse output processor calls these integration definitions.
    
    - DigitalLendingIndiaGetPersonEmpAddrDtl
    - DigitalLendingIndiaCreatePartyScreening
    - DigitalLendingIndiaCreatePartyScreeningStep
    - DigitalLendingIndiaUpdatePersonEmployment
    
    To handle the response from the external service API for an applicant’s employment verification, configure the cloned copy of the DigitalLendingIndiaUpdatePersonEmployment Data Mapper.
3. Save your changes and activate the integration definition.

#### See Also

- [Example: Stage Management Plan for Applicant](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_applicant.htm&release=264.0.0&type=5 "Define the stages for the Applicant object. Use Stage Management to configure when and how you want an applicant record to move from one stage to another. Define the steps to be performed when an applicant record moves to a particular stage.")