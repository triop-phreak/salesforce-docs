---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13dd8742421c0ab7979dbf282866732c590d86dda86d3d6c2c831b5fbba0c6d6
title: Set Up an Integration for Address Match with Aadhaar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_address_match_with_aadhaar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_address_match_with_aadhaar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f23ac9b7f5c5e539b8afe45061f8694b40b9eaa53351571f67fb38f5ee3ea941
description: Set up an integration to match the address provided by your loan applicants with their address on the Aadhaar card.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Address Match with Aadhaar

Set up an integration to match the address provided by your loan applicants with their address on the Aadhaar card.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d283539e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d283539e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d283539e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d283539e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d283539e72 ">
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
    3. Enter DigitalLendingIndiaAddressMatchIntegDef as the integration definition name.
    4. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to match the address of the party profile with the address in Aadhaar.
    6. Select **DigitalLendingIndia\_AddressMatchRequest** as the input processor.
    7. Select **DigitalLendingIndia\_AddressMatchResponse** as the output processor.
    8. Turn on Integration Ochestrator.
    9. Select the **IntegrationOrchestrationShowIntegTimelineDetails** Flexcard.
        
        Make sure to select a cloned and activated version of the Flexcard. This Flexcard shows the integration execution status and the request and response details.
    10. Select **Automatic** as the integration execution mode.
    
    This integration definition is automatically invoked during the Identity Verification stage of the party profile record, provided a stage transition plan is configured for the party profile in Stage Management. See [Create a Stage Management Configuration for Party Profile Stages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_stage_management_configuration_for_party_profile_stages.htm&release=264.0.0&type=5 "Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of a party profile record in a loan origination workflow.").
    
    The DigitalLendingIndia\_AddressMatchRequest input processor calls these Data Mappers.
    
    - DigitalLendingIndiaGetInitiatedPartyIdentity
    - DigitalLendingIndiaGetPartyProfilePermanentAddress
    - DigitalLendingIndiaGetPartyProfileAadhaarAddress
    - DigitalLendingIndiaCreatePartyIdentityVerf
    - DigitalLendingIndiaCreatePayloadAddressMatch
    
    To prepare the input in a format as expected by the external service API for party profile address match with Aadhaar, configure the cloned copy of the DigitalLendingIndiaCreatePayloadAddressMatch Data Mapper.
    
    The DigitalLendingIndia\_AddressMatchResponse output processor calls these Data Mappers.
    
    - DigitalLendingIndiaGetPartyProfileAccount
    - DigitalLendingIndiaUpdateVerificationIdEntities
    - DigitalLendingIndiaGetPartyProfilePermanentAddress
    - DigitalLendingIndiaUpdatePartyProfileAddress
    
    To handle the response from the external service API party profile address match with Aadhaar, configure the cloned copy of the DigitalLendingIndiaUpdatePartyProfileAddress Data Mapper.
3. Save your changes and activate the integration definition.

#### See Also

- [Example: Stage Management Plan for Party Profile](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_party_profile.htm&release=264.0.0&type=5 "Define the stages for the Party Profile object. Use Stage Management to configure when and how you want a party profile record to move from one stage to another. Define the steps to be performed when a party profile record moves to a particular stage.")