---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 946024e304e105e5d0612dd9bd81a9157d8a59b3765677a4f68e31019d5cb135
title: Set Up an Integration for Voter ID Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_voter_id_authentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_voter_id_authentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 538f37a1c41d8488c3ac88719aebfb4aea33733e56f1855f36041769a068fa75
description: Configure the integration to initiate a Voter ID authentication process. This integration retrieves the Voter ID number from the applicant's Party Profile (Primary Identifier field) and passes it as an input to an external API to verify its validity. This integration can be configured on Stage Management on PartyProfile on the required stage transition, e.g., on Initiated stage.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Voter ID Authentication

Configure the integration to initiate a Voter ID authentication process. This integration retrieves the Voter ID number from the applicant's Party Profile (Primary Identifier field) and passes it as an input to an external API to verify its validity. This integration can be configured on Stage Management on PartyProfile on the required stage transition, e.g., on Initiated stage.

### Required Editions

The ‘Primary Identification Type’ field on the Party Profile must be set to ‘Voter ID’ to run this integration and ‘Primary Identifier’ should be populated with the Voter ID of applicant.

Available in: Lightning Experience in Professional, Enterprise, and Unlimited Editions that have Financial Services Cloud enabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180055e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180055e47 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180055e47 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180055e47 ">To create or update an Integration Procedure, Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180055e47 ">
              <p>OmniStudio Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180055e47 ">To create a stage management configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180055e47 ">
              <p>Stage Management Design User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Stage Management User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Configure the integration definition with the following details:
    
    1. Select the type as **External Services Defined**.
    2. Enter the integration definition name as DigitalLendingIndiaVoterIdAuthIntegDef.
    3. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    4. For action, select the method or the operation of the service provider API to be called to authenticate the applicant's Voter ID.
    5. Select the input processor as **DigitalLendingIndia\_VoterIdAuthRequest**.
    6. Select the output processor as **DigitalLendingIndia\_VoterIdAuthResponse**.
    7. Turn on Integration Orchestrator.
    8. Select the **IntegrationOrchestrationShowIntegTimelineDetails** Flexcard. Make sure to select a cloned and activated version of the Flexcard. This Flexcard shows the integration execution status and the request and response details.
    
    Invocation Details:
    
    This integration is invoked by the DigitalLendingIndia\_DLandVoterIdAuthHandle integration procedure from the DigitalLendingIndia\_DLAndVoterIdAuthOS Omniscript. This Omniscript is designed to be launched as a manual task from the Record Stage Overview component during a relevant stage of the Party Profile, such as Initiated, Identity Verification, in your Stage Management plan.
    
    Data Mapper Configuration:
    
    For Voter ID Authentication:
    
    Handler Integration Processor DigitalLendingIndia\_DLandVoterIdAuthHandle calls the integration definition DigitalLendingIndiaVoterIdAuthIntegDef which contains below input and output processor.
    
    The input processor DigitalLendingIndia\_VoterIdAuthenticationRequest calls the following data mappers to prepare the request payload:
    
    - DigitalLendingIndiaGetInitiatedPartyIdentity
    - DigitalLendingIndiaGetPartyProfileVoterIdInfo
    - DigitalLendingIndiaCreatePartyIdVerfForVoterId
    - DigitalLendingIndiaCreateVoterIdAuthRequestPaylod
    
    The output processor DigitalLendingIndia\_VoterIdAuthenticationResponse calls the following data mappers to process the response from the external service:
    
    - DigitalLendingIndiaGetPartyIdentityVerfRecords
    - DigitalLendingIndiaGetPartyProfileVoterIdDetails
    - DigitalLendingIndiaUpdatePartyIdVerfForVoterId
    
    For Name Match of Voter ID Holder with Party Profile Name
    
    This integration is invoked by the DigitalLendingIndia\_InitiateNameMatchHandler integration procedure from the DigitalLendingIndia\_DLAndVoterIdAuth Omniscript when voter Id authentication integration is invoked successfully.
    
    Handler Integration Processor DigitalLendingIndia\_InitiateNameMatchHandler calls the following data mappers and integration definition DigitalLendingIndiaNameMatchIntegDef which contains below input and output processor
    
    Handler Data Mappers
    
    - DigitalLendingIndiaCreatePayloadNameMatch
    - DigitalLendingIndiaGetPartyProfileAccount
    - UpdatePartyIdentityVerificationForNameMatch
    
    The input processor DigitalLendingIndia\_InitiateNameMatchRequest calls the following data mappers to prepare the request payload.
    
    - DigitalLendingIndiaGetPartyIdentityandPartyIdentityStepRecords
    - DigitalLendingIndiaCreatePartyIdentityVerificationStep
    - DigitalLendingIndiaTransformNameMatchRequest
    
    The output processor DigitalLendingIndia\_InitiateNameMatchResponse calls the DigitalLendingIndiaTransformNameMatchResponse data mapper to process the response from the external service.
    
    Ensure you configure cloned copies of these data mappers as required, to align with your specific external service provider’s API requirements.
4. Save your changes and activate the integration definition.

#### See Also

- [Example: Stage Management Plan for Party Profile](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_party_profile.htm&release=264.0.0&type=5 "Define the stages for the Party Profile object. Use Stage Management to configure when and how you want a party profile record to move from one stage to another. Define the steps to be performed when a party profile record moves to a particular stage.")