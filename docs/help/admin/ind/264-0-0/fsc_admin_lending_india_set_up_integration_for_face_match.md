---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41e90975723c60223eebf5355efc277203ec6338fa650350086d8d130936b6b5
title: Set Up an Integration for Face Match
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_lending_india_set_up_integration_for_face_match.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_lending_india_set_up_integration_for_face_match.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2329b9432457cd7917e0e41d87edbf08b2af7b507d9a31f0d537f8194b8c767e
description: Set up an integration to verify an applicant’s identity by comparing the applicant’s uploaded photo with the downloaded image from their Aadhaar card.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Face Match

Set up an integration to verify an applicant’s identity by comparing the applicant’s uploaded photo with the downloaded image from their Aadhaar card.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d271092e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d271092e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d271092e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d271092e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d271092e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. To match the two photos, create an integration definition.
    
    1. Click**\+ New**.
    2. Select**External Services Defined**as the type.
    3. EnterDigitalLendingIndiaFaceMatchIntegDefas the integration definition name.
    4. For the external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For the action, select the method or the operation of the service provider API to be called to match the address of the party profile with the address in Aadhaar.
    6. Select **DigitalLendingIndia\_FaceMatchRequest** as the input processor.
    7. Select **DigitalLendingIndia\_FaceMatchResponse** as the output processor.
    
    This integration definition is invoked by the DigitalLendingIndiaInitiateFaceMatchRequest integration procedure from the DigitalLendingIndiaApplicationFormOnboarding and DigitalLendingIndiaAdditionalApplicantOnboarding Omniscripts. It is triggered when a user clicks the Verify button on the Omniscript.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The Verify Photo button appears only after the authentication for the Aadhaar has been done and the photo has been uploaded.
    
    The DigitalLendingIndiaInitiateFaceMatchRequest integration procedure calls these data mappers
    
    - DigitalLendingIndiaGetAadhaarImagefromPartyProfile
    - DigitalLendingIndiaGetPhotographContentDocumentId
    
    The DigitalLendingIndia\_FaceMatchRequest input processor calls these data mappers.
    
    - DigitalLendingIndiaCreatePayloadFaceMatch
    - DigitalLendingIndiaGetInitiatedPartyIdentity
    - DigitalLendingIndiaCreatePartyIdVerification
    
    The DigitalLendingIndia\_FaceMatchResponse output processor calls these data mappers.
    
    - DigitalLendingIndiaGetPartyProfileAccount
    - DigitalLendingIndiaUpdateVerficationIdEntities
    - DigitalLendingIndiaTransformFaceMatchResponse
    
    To handle the response from the external service API for matching the two photos, configure the cloned copy of the DigitalLendingIndiaTransformFaceMatchResponse data mapper.
3. Save your changes and activate the integration definition.