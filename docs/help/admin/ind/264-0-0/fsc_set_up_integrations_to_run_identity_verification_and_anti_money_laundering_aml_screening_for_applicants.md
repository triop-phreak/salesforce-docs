---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50e5cc274c458623e128edf74ac7e773238bec2eac3e1a63dd56b4c131f40b7d
title: Set Up Integrations to Run Identity Verification and Anti-Money Laundering (AML) Screening for Applicants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_set_up_integrations_to_run_identity_verification_and_anti_money_laundering_aml_screening_for_applicants.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_integrations_to_run_identity_verification_and_anti_money_laundering_aml_screening_for_applicants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfb20dff92e25c38ba8a022b61bb8bec37fd6b9812606a8117a64d3a167f1402
description: To connect Salesforce with an external system for AML screening and identity verification checks for applicants, create integration definitions. Then, call the integration definition from an invocable action within a flow or from an integration procedure in an OmniScript.
products:
  - Financial Services
release: "264"
---
# Set Up Integrations to Run Identity Verification and Anti-Money Laundering (AML) Screening for Applicants

To connect Salesforce with an external system for AML screening and identity verification checks for applicants, create integration definitions. Then, call the integration definition from an invocable action within a flow or from an integration procedure in an OmniScript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d293442e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d293442e69 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d293442e69 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d293442e69 ">To create or update an OmniScript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d293442e69 ">OmniStudio Admin permissions set</td>

          </tr>
        </tbody>
      </table>

To run identity verification and AML screening of applicants using the sample FSC\_OnboardingOmniScript, create integration definitions and call them from either an Integration Procedure action in the OmniScript or from the Invoke the Industries Send External Async Request Action flow.

The specific integration definitions that you must create depend on the specific external systems that you’re integrating with for running the verification and screening checks. Learn more about integration definitions in [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US).

1. If you created integration definitions to run identity verification and AML screening in an external system, modify the sample FSC\_Onboarding OmniScript to add Integration Procedure actions that call these integration definitions.
    1. Open the OmniScript in OmniStudio Designer.
    2. From the OmniStudio Designer Build panel, under Actions, drag an Integration Procedure action onto the canvas.
        
        Drag the action onto the canvas after the Request Services step.
    3. In OmniScript, click **Integration Procedure Action** to open the Properties panel.
    4. In the Properties panel, in the Integration Procedure field, find and select the integration definition that you created for identity verification.
    5. Repeat the steps to add another integration procedure for AML screening of applicants.
2. To check the status of the identity verification and AML screening and to show the responses during the onboarding process, call the definitions from a flow.
    
    You must create two additional integration definitions to check the status of the identity verification and AML screening checks in the third-party system, respectively.
    
    1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. From the list of flows, click **Onboarding: Process a Party Profile to Onboard a New Applicant**.
    3. Edit the Initiate Identity Verification step resource and reference the integration definition that you created to check the status of the identity verification process.
    4. Edit the Initiate Screening Checks step resource and reference the integration definition that you created to check the status of the screening checks.
    5. Save your changes and activate the OmniScript.