---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 507ea72eaa741ad5ce3112e3efd904574416788de598090004b74ce1567d0f7e
title: Set Up an Integration for Digilocker
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_digilocker.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_digilocker.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c54f8e29bc98c137d3d33e130f38508d21d8ce9a175e7f0e16ee023c03233f3b
description: Configure the integration to connect with Digilocker, allowing applicants to fetch and upload their official documents directly into the loan application. This integration provides a secure and streamlined way for users to submit required documentation like Aadhaar and PAN cards.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Digilocker

Configure the integration to connect with Digilocker, allowing applicants to fetch and upload their official documents directly into the loan application. This integration provides a secure and streamlined way for users to submit required documentation like Aadhaar and PAN cards.

### Required Editions

Available in: Lightning Experience in Professional, Enterprise, and Unlimited Editions that have Financial Services Cloud enabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d197270e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197270e44 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197270e44 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197270e44 ">To create or update an Integration Procedure, Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197270e44 ">
              <p>OmniStudio Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

API 1: Initiate Document Request

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Configure the integration definition with the following details:
    
    1. Select the type as **External Services Defined**.
    2. Enter the integration definition name as DigitalLendingIndiaDigilockerRequestIntegDef.
    3. For external service, enter the name of the registered external service you want to use to connect to the Digilocker API.
    4. For action, select the service provider API method to be called to request documents from Digilocker.
    5. Select the input processor as **DigitalLendingIndia\_DigilockerRequest**.
    6. Select the output processor as **DigitalLendingIndia\_DigilockerResponse**.
    7. Turn on Integration Orchestrator.
    
    Invocation Details:
    
    This integration is a UI-Triggered Integration, invoked bythe DigitalLendingIndia\_InitiateDigilockerRequest integration procedure from the DigitalLendingIndia\_DigilockerRequestOmniscript. This Omniscript can be configured as a manual task within a stage like Document Validation in your Stage Management plan.
    
    The handler processor DigitalLendingIndia\_InitiateDigilockerRequest calls the DigitalLendingIndiaDigilockerRequestIntegDef integration definition and the following data mappers:
    
    - DigitalLendingIndiaCreatePayloadForDigilocker
    - DigitalLendingIndiaFetchPartyIDVForInitiatedPartyProfile
    - DigitalLendingIndiaCreateAuthFormConsent
    - DigitalLendingIndiaGetPartyIdVerfStatusForDigilocker
    
    Data Mapper Configuration:
    
    The input processor DigitalLendingIndia\_DigilockerRequest calls the following data mappers to prepare the request:
    
    - DigitalLendingIndiaTransformDigilockerRequest
    
    The output processor DigitalLendingIndia\_DigilockerResponse calls the following data mappers to handle the response and create Party Identity Verification records for the requested documents.:
    
    - DigitalLendingIndiaGetInfoFromPartyProfile
    - DigitalLendingIndiaGetPartyIdVerfForRecDigio
    - DigitalLendingIndiaCreatePartyIdVerfForDigilocker
4. Save your changes and activate the integration definition.

API 2: Get document request status

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Configure the integration definition with the following details:
    
    1. Select the type as **External Services Defined**.
    2. Enter the integration definition name as DigitalLendingIndiaDigilockerRequestStatusIntegDef
    3. For external service, enter the name of the registered external service you want to use to connect to the Digilocker API.
    4. For action, select the service provider API method to be called to get the document request status.
    5. Select the input processor as **DigitalLendingIndia\_DigilockerStatusRequest**.
    6. Select the output processor as **DigitalLendingIndia\_DigilockerStatusResponse**.
    7. Turn on Integration Orchestrator.
    
    Invocation Details:
    
    This integration is a UI-Triggered Integration, invoked by DigitalLendingIndia\_InitiateDigilockerStatusRequest integration procedure from the DigitalLendingIndia\_DigilockerRequest OmniScript. This Omniscript can be configured as a manual task within a stage like Document Validation in your Stage Management plan.
    
    The handler processor DigitalLendingIndia\_InitiateDigilockerStatusRequest calls the DigitalLendingIndiaDigilockerRequestStatusIntegDef integration definition and the following data mappers:
    
    - DigitalLendingIndiaGetPartyIdVerfStatusForDigilocker
    
    Data Mapper Configuration:
    
    The input processor DigitalLendingIndia\_DigilockerStatusRequest calls the following data mapper to prepare the request:
    
    - DigitalLendingIndiaGetPartyIdentityVerfRecDigiLocker
    
    The output processor DigitalLendingIndia\_DigilockerStatusResponse calls the following data mappers to handle the response:
    
    - DigitalLendingIndiaGetPartyIdentityVerfRecDigiLocker
    - DigitalLendingIndiaCreatePartyIdVerfForDigilocker
4. Save your changes and activate the integration definition.

API 3: Download the shared documents

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Configure the integration definition with the following details:
    
    1. Select the type as **External Services Defined**.
    2. Enter the integration definition name as DigitalLendingIndiaDownloadMediaAPI
    3. For external service, enter the name of the registered external service you want to use.
    4. For action, select the service provider API method to be called to download the shared documents.
    5. Select the input processor as **DigitalLendingIndia\_DownloadMediaRequest**.
    6. Select the output processor as **DigitalLendingIndia\_DownloadMediaResponse**.
    7. Turn on Integration Orchestrator.
    
    Invocation Details:
    
    This integration is a UI-Triggered Integration, invoked by DigitalLendingIndia\_DownloadMediaHandler integration procedure from the DigitalLendingIndia\_DigilockerRequest OmniScript. This Omniscript can be configured as a manual task within a stage like Document Validation in your Stage Management plan.
    
    The handler processor DigitalLendingIndia\_DownloadMediaHandler calls the DigitalLendingIndiaDownloadMediaAPI integration definition and the following data mappers:
    
    - DigitalLendingIndiaGetPartyIDVDetailsForDownloadMedia
    - DigitalLendingIndiaCreatePayloadForDownloadMedia
    - DigitalLendingIndiaGetDCIInfo
    - DigitalLendingIndiaDownloadMediaDCI
    - DigitalLendingIndiaExtractContentDocumentId
    - DigitalLendingIndiaCreateContentDocLink
    - DigitalLendingIndiaUpdatePartyIdvDigilocker
4. Save your changes and activate the integration definition.