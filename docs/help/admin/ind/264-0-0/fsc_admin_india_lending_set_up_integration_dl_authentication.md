---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 494a3eb4e6418f64642ff75b9ff6e2393ced668140c0e868681996e715b3cdda
title: Set Up an Integration for Driver's License (DL) Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_dl_authentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_dl_authentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4673d839b39581fa06d67435bfd5750d3ac81c558449c2f60d05ee63ea093abf
description: Configure the integration to initiate a Driver's License (DL) authentication process. This integration retrieves the DL number from the applicant's Party Profile (Primary Identifier field) and passes it to an external API to verify its validity. This integration can be configured on Stage Management on PartyProfile on the required stage transition, e.g., on Initiated stage.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Driver's License (DL) Authentication

Configure the integration to initiate a Driver's License (DL) authentication process. This integration retrieves the DL number from the applicant's Party Profile (Primary Identifier field) and passes it to an external API to verify its validity. This integration can be configured on Stage Management on PartyProfile on the required stage transition, e.g., on Initiated stage.

### Required Editions

The ‘Primary Identification Type’ field on the Party Profile must be set to ‘Driving License’ to run this integration. Also, ‘Primary Identifier’ field on the Party Profile must be set to the DL number and ‘Date of Birth’ field should be populated.

Available in: Lightning Experience in Professional, Enterprise, and Unlimited Editions that have Financial Services Cloud enabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d309944e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d309944e47 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d309944e47 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d309944e47 ">To create or update an Integration Procedure, Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d309944e47 ">
              <p>OmniStudio Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d309944e47 ">To create a stage management configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d309944e47 ">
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
    2. Enter the integration definition name as DigitalLendingIndiaDrivingLicenseAuthIntegDef.
    3. For external service, enter the name of the registered external service that you want to use.
    4. For action, select the service provider API method to be called to authenticate the applicant's DL.
    5. Select the input processor as **DigitalLendingIndia\_DrivingLicenseAuthenticationRequest**.
    6. Select the output processor as **DigitalLendingIndia\_DrivingLicenseAuthenticationResponse**.
    7. Turn on Integration Orchestrator.
    8. Select the **IntegrationOrchestrationShowIntegTimelineDetails** Flexcard. Make sure to select a cloned and activated version of the Flexcard. This Flexcard shows the integration execution status and the request and response details.
    
    Invocation Details
    
    This integration is invoked by the DigitalLendingIndia\_DLandVoterIdAuthHandle integration procedure from the DigitalLendingIndia\_DLAndVoterIdAuthOS Omniscript. This Omniscript is designed to be launched as a manual task from the Record Stage Overview component during a relevant stage of the Party Profile, such as Initiated or Identity Verification, in your Stage Management plan.
    
    For DL Authentication:
    
    Handler Integration Processor DigitalLendingIndia\_DLandVoterIdAuthHandle Integration Procedure calls integration definition DigitalLendingIndiaVoterIdAuthIntegDef which contains below input and output processor.
    
    Data Mapper Configuration
    
    The input processor DigitalLendingIndia\_DrivingLicenseAuthenticationRequest calls the following data mappers to prepare the request:
    
    - DigitalLendingIndiaGetInitiatedPartyIdentity
    - DigitalLendingIndiaGetPartyProfileDrivingLicenseInfo
    - DigitalLendingIndiaCreatePartyIdVerfForDrivingLicense
    - DigitalLendingIndiaCreateDrivingLicenseAuthRequestPayload
    
    The output processor DigitalLendingIndia\_DrivingLicenseAuthenticationResponse calls the following data mappers to process the response:
    
    - DigitalLendingIndiaGetPartyIdentityVerfRecords
    - DigitalLendingIndiaGetPartyProfileDrivingLicenseInfo
    - DigitalLendingIndiaUpdatePartyIdVerfForDrivingLicense
    
    For Name Match of DL Holder with Party Profile Name:
    
    This integration is invoked by the DigitalLendingIndia\_InitiateNameMatchHandler integration procedure from the DigitalLendingIndia\_DLAndVoterIdAuth Omniscript when DL authentication integration is invoked successfully.
    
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
4. Save your changes and activate the integration definition.