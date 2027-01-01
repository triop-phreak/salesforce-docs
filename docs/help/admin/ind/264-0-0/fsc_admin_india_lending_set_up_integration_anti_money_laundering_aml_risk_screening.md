---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78dc29a77fba6d4f7be796c866e41eeb36313bfcea5c308a11f19e67fa530fcc
title: Set Up an Integration for Anti-Money Laundering (AML) Risk Screening
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_anti_money_laundering_aml_risk_screening.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_anti_money_laundering_aml_risk_screening.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 320ff6a7da9fd8d204d89403fe6cd6afe2ac6dbe87bca69952a44c2a2ab3923d
description: Set up an integration to identify and mitigate possible risks associated with money laundering and other fraudulent financial activities.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Anti-Money Laundering (AML) Risk Screening

Set up an integration to identify and mitigate possible risks associated with money laundering and other fraudulent financial activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d212189e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212189e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212189e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212189e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212189e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital
                Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. Create an integration definition.
    
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaAMLScreeningIntegDef as the integration definition name.
    4. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to run the AML screening.
    6. Select **DigitalLendingIndiaAMLRequest** as the input processor.
    7. Select **DigitalLendingIndiaAMLResponse** as the output processor.
    8. Turn on Integration Ochestrator.
    9. Select the **IntegrationOrchestrationShowIntegTimelineDetails** Flexcard.
        
        Make sure to select a cloned and activated version of the Flexcard. This Flexcard shows the integration execution status and the request and response details.
    10. Select **Automatic** as the integration execution mode.
    
    This integration definition is automatically invoked during the risk screening stage of the party profile record, provided a stage transition plan is configured for the party profile stages in Stage Management. See [Create a Stage Management Configuration for Party Profile Stages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_stage_management_configuration_for_party_profile_stages.htm&release=264.0.0&type=5 "Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of a party profile record in a loan origination workflow.").
    
    The DigitalLendingIndiaAMLRequest input processor calls these Data Mappers.
    
    - DigitalLendingIndiaGetPartyProfileAccount
    - DigitalLendingIndiaCreatePartyScreening
    - DigitalLendingIndiaTransformAMLRequest
    
    To prepare the input in a format as expected by the external service API for performing AML screening, configure the cloned copy of the DigitalLendingIndiaTransformAMLRequest Data Mapper.
    
    The DigitalLendingIndiaAMLResponse output processor calls these data mappers.
    
    - DigitalLendingIndiaGetPtyProfileIdAssocWithScrnSumRecord
    - DigitalLendingIndiaCreatePartyScreening
    - DigitalLendingIndiaCreatePartyScreeningStep
3. Save your changes and activate the integration definition.

#### See Also

- [Example: Stage Management Plan for Party Profile](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_party_profile.htm&release=264.0.0&type=5 "Define the stages for the Party Profile object. Use Stage Management to configure when and how you want a party profile record to move from one stage to another. Define the steps to be performed when a party profile record moves to a particular stage.")