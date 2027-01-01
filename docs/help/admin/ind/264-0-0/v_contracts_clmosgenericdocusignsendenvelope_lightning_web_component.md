---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: effb93bf30883390ff9574f9d2ffb808e9be17d48cfbc3f93d7634c4b7057325
title: clmOsGenericDocuSignSendEnvelope Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clmosgenericdocusignsendenvelope_lightning_web_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmosgenericdocusignsendenvelope_lightning_web_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc559d2e15a270950f9c4fddd9ad8753bbf958e2139b226185f5a50029e66449
description: This Lightning Web Component is an OmniscriptBaseMixin component that sends documents for eSignature through DocuSign using the DocuSign API.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# clmOsGenericDocuSignSendEnvelope Lightning Web Component

This Lightning Web Component is an OmniscriptBaseMixin component that sends documents for eSignature through DocuSign using the DocuSign API.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available only for ​Salesforce Industries Communications, Media, and Energy Fall '20 users.

## Data Handling

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94895e51">
              <p style="margin-bottom:0;">Property Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94895e57">
              <p style="margin-bottom:0;">Required?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94895e63">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e51 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">context-id</strong>
              </p>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e57 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e63 ">
              <p style="margin-bottom:0;">Object Id</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e51 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">signers</strong>
              </p>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e57 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e63 ">
              <p style="margin-bottom:0;">List of contacts that the document envelope is sent to</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e51 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">document-list</strong>
              </p>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e57 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e63 ">
              <p style="margin-bottom:0;">List of files or documents attached in the document
                envelope</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e51 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">is-draggable</strong>
              </p>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e57 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e63 ">
              <p style="margin-bottom:0;">Boolean value to enable the list of recipients to have drag and drop
                functionality</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e51 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">is-deletable</strong>
              </p>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e57 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e63 ">
              <p style="margin-bottom:0;">Boolean value to enable the ability to delete a row in the recipient
                list</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e51 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">show-add-recipient</strong>
              </p>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e57 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e63 ">
              <p style="margin-bottom:0;">Enables the ability to add new rows to the recipient
                list</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e51 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">page-size</strong>
              </p>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e57 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e63 ">
              <p style="margin-bottom:0;">Enables the ability to change the list of sizes to
                display</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e51 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">show-access-code</strong>
              </p>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e57 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94895e63 ">
              <p style="margin-bottom:0;">Boolean value to enable access code for each recipient</p>
            </td>

          </tr>
        </tbody>
      </table>

## Event Handlers

This component returns a list of contacts when the user interacts with it. This component returns the data with the following structure.

```
{
  "docuSignEnvelopeId": "STRING",
  "genericEnvelopeId": Id
}
```

The parameters include:

**docuSignEnvelopeId**: The generated DocuSignEnvelope ID, which is used to check the status of the DocuSignEnvelope. This is not returned if the file attached is large because processing is done asynchronously.

**genericEnvelopeId**: The generated Id of the GenericEnvelope object. This is always returned for the file attached, whether the size is large or small.

## Files Included

**clmOSGenericDocuSignSendEnvelope** includes the following files:

- **clmOsGenericDocuSignSendEnvelope.html**
- **clmOsGenericDocuSignSendEnvelope.js**
- **clmOsGenericDocuSignSendEnvelope.css**
- **clmOsGenericDocuSignSendEnvelope.js-meta.xml**

## Other Vlocity and Salesforce Lightning Web Components Included

The **clmOsGenericDocuSignSendEnvelope** Lightning Web Component extends the OmniscriptBaseMixin component.

Vlocity Lightning Web Components included:

- **genericDocuSignUtil**
- **clmCustomLabels**
- **OmniscriptBaseMixin**

Salesforce Lightning Web Components included:

- **api**
- **track**
- **LightningElement**

## Used in Other CLM Lightning Web Components

None.