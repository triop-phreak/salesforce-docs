---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a4c6f3905a70f22a228d9f8d463825423ba184155611d1c204c93c9c408e80c
title: Set Up an Integration for Selfie Liveness Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_selfie_liveness_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_selfie_liveness_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78882ce197daa4b538572eed18e8bd86a5876af65f14bb38992ffa6aaa7082a4
description: To verify the applicant’s identity by sending a selfie liveness check link to the applicant and get the status of the liveness check after the initiation, create integration definitions.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Selfie Liveness Check

To verify the applicant’s identity by sending a selfie liveness check link to the applicant and get the status of the liveness check after the initiation, create integration definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d134226e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134226e74 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134226e74 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134226e74 ">To create or update an integration procedure, data mapper, or Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134226e74 ">
              <p>Omnistudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. To get the consent for Aadhaar authentication, create an integration definition.
    
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaSelfieLivenessCheckIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to send the selfie liveness check link.
    6. Select **DigitalLendingIndia\_SelfieLivenessCheckRequest** as the input processor.
    7. Select **DigitalLendingIndia\_SelfieLivenessCheckResponse** as the output processor.
    
    This integration definition is invoked by the DigitalLendingIndia\_InitiateLivenessCheck integration procedure from the DigitalLendingIndiaSelfieLivenessCheck Omniscript. It's triggered when a user clicks **Send Liveness Check Link** in the Omniscript.
    
    The DigitalLendingIndia\_InitiateLivenessCheck integration procedure calls the DigitalLendingIndiaCreateSelfieLivenessCheckPayload data mapper.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note To make this feature a part of an applicant’s loan intake journey, embed the DigitalLendingIndiaSelfieLivenessCheck Omniscript as a child Omniscript in the standard Omniscript DigitalLendingIndia\_ApplicationFormOnboarding (used for loan intake process) or any other Omniscript created by the customer for this requirement.
    
    The DigitalLendingIndia\_SelfieLivenessCheckRequest input processor calls these data mappers.
    
    - DigitalLendingIndiaTransformLivenessCheckReqst
    - DigitalLendingIndiaGetPartyIdentityVerfRecords
    - DigitalLendingIndiaCreatePartyIdentityVerfForLiveness
    
    The DigitalLendingIndia\_SelfieLivenessCheckResponse output processor calls these data mappers.
    
    - DigitalLendingIndiaGetPartyIdentityVerfRecords
    - DigitalLendingIndiaUpdatePartyIdVerfForLiveness
    - DigitalLendingIndiaTransformLivenessCheckResp
3. Save your changes, and activate the integration definition.
4. To check the status of the selfie liveness check, create another integration definition.
    
    1. Click **\+ New**
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaLivenessStatusIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to check the status of the selfie liveness check.
    6. Select **DigitalLendingIndia\_LivenessStatusRequest** as the input processor.
    7. Select **DigitalLendingIndia\_LivenessStatusResponse**as the output processor.
    
    The DigitalLendingIndia\_InitiateLivenessStatus integration procedure calls the DigitalLendingIndiaCreateLivenessStatusPayload data mapper.
    
    The DigitalLendingIndia\_LivenessStatusRequest input processor calls the DigitalLendingIndiaLivenessStatusPayload data mapper.
    
    The DigitalLendingIndia\_LivenessStatusResponse output processor calls these data mappers.
    
    - DigitalLendingIndiaUpdatePartyIdVerfForLiveness
    - DigitalLendingIndiaTransformLivenessStatusResp
5. Save your changes, and activate the integration definition.