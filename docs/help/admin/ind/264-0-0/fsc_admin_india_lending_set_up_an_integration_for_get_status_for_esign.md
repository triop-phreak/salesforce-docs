---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 013e5ea139afda42495d9bd456a70a611b5ac684396543c160a1f105cf1e2c06
title: Set Up an Integration for Get Status for ESign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_an_integration_for_get_status_for_esign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_an_integration_for_get_status_for_esign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bcd26208bfb51087e4bf13853e0385ecda7deb7e9e5e12e3439f63f74a46e6c
description: To get the status of the document that was sent for ESign, set up an integration.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Get Status for ESign

To get the status of the document that was sent for ESign, set up an integration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163479e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163479e60 ">To create integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163479e60 ">IndustriesIntegrationFwk</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163479e60 ">To create or update an integration procedure, Data Mapper, or Omniscript:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163479e60 ">
              <p>OmniStudio Admin permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The get status for esign documentAPI sends verification status of different signers as different elements of the VerificationStatus array JSON node. The integration reads the sign-status of the first signer sent in the SignerInfo array because it's built for a single signer. To extend this capability, you can make changes in the DigitalLendingIndia\_GetEstampDocumentStatusResponse IP by cloning it.

After the EStamp Session API is called, the user must store the received documentId in a custom field on the ContentVersionObject.

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. Create an integration definition.
    
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaESignGetDocumentIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to get the status of the document.
    6. Select **DigitalLendingIndia\_GetEsignDocumentStatusRequest** as the input processor.
    7. Select **DigitalLendingIndia\_GetEsignDocumentStatusResponse** as the output processor.
    
    The DigitalLendingIndia\_GetDocumentStatus integration procedure calls the DigitalLendingIndiaSetDocumentIdtoPayload Data Mapper.
    
    This integration procedure invokes the DigitalLendingIndiaESignGetDocumentIntegDef integration definition from the DigitalLendingIndia\_GetEsignDocumentStatus Omniscript.
3. Save your changes, and activate the integration definition.
    
    The DigitalLendingIndia\_GetEsignDocumentStatusRequest input processor calls the DigitalLendingIndiaSetPayloadForEsignStatus Data Mapper.
    
    The DigitalLendingIndia\_GetEsignDocumentStatusResponse output processor calls these Data Mappers.
    
    - DigitalLendingIndiaTransformEsignStatusResponse
    - DigitalLendingIndiaCreateDocChkItmForEsignedDoc