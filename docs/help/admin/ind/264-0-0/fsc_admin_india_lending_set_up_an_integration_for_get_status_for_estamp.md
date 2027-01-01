---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc6d2a0480b8feb92f1b7ef0761592f873519546e8cb33e4001e913079a75dd1
title: Set Up an Integration for Get Status for EStamp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_an_integration_for_get_status_for_estamp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_an_integration_for_get_status_for_estamp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e220af8d4dbf692bb1a086a0f8ff0c3eb76dfdc11ada84d8deb9985f9ca14478
description: To get the status of the document that was sent for EStamp, set up an integration.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Get Status for EStamp

To get the status of the document that was sent for EStamp, set up an integration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d351331e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d351331e60 ">To create integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d351331e60 ">IndustriesIntegrationFwk</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d351331e60 ">To create or update an integration procedure, Data Mapper, or
              Omniscript:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d351331e60 ">
              <p>OmniStudio Admin permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>
          </tr>
        </tbody>
      </table>

After the EStamp Session API is called, the user must store the received 'transactionId' in a custom field on the DocumentChecklistItemObject.

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. Create an integration definition.
    
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaEStampGetDocumentIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to get the status for the document.
    6. Select **DigitalLendingIndia\_GetEstampDocumentStatusRequest** as the input processor.
    7. Select **DigitalLendingIndia\_GetEstampDocumentStatusResponse** as the output processor.
    
    The DigitalLendingIndia\_GetDocumentStatusEstamp integration procedure calls the DigitalLendingIndiaSetTransactionIdtoPayload Data Mapper.
    
    This integration procedure invokes the DigitalLendingIndiaEStampGetDocumentIntegDef integration definition from the DigitalLendingIndia\_GetEstampDocumentStatus Omniscript.
3. Save your changes and activate the integration definition.
    
    The DigitalLendingIndia\_GetEstampDocumentStatusRequest input processor calls the DigitalLendingIndiaSetPayloadForEstampStatus data mapper.
    
    The DigitalLendingIndia\_GetEstampDocumentStatusResponse output processor calls these data mappers.
    
    - DigitalLendingIndiaTransformEstampStatusResp
    - DigitalLendingIndiaCreateDocChkItmForEstampDoc