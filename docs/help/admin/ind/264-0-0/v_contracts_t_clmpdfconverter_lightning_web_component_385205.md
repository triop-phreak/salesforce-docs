---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 258f4d1aa642f4403e307e14fdcdcf46baf2bbf6ac0e963ef028847344c0da3f
title: clmPdfConverter Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_clmpdfconverter_lightning_web_component_385205.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmpdfconverter_lightning_web_component_385205.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13dbb6a7bf73b83c1b78c7f5cb51485aac8d1f12354c91a2cfe050c59399f924
description: Use this Lightning Web Component to convert Microsoft Word DOCX documents and Microsoft PowerPoint PPTX documents to PDF documents, and attach them to sObjects.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# clmPdfConverter Lightning Web Component

Use this Lightning Web Component to convert Microsoft Word DOCX documents and Microsoft PowerPoint PPTX documents to PDF documents, and attach them to sObjects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for the following users only:

- ​Salesforce Industries Communications, Media, and Energy Spring '20 and later
- Vlocity Insurance Spring '20 and later

This component is referenced in **clmOsDocxGenerateDocument** LWC parent component. This component can also be independently invoked in custom LWC by passing all the required attributes.

## Data Handling

The **clmPdfConverter.html** file handles the events and import of PDF libraries.

The **clmPdfConverter.js** file takes the following input parameters:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7961e75">
              <p style="margin-bottom:0;">Input Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7961e80">
              <p style="margin-bottom:0;">Required or Optional?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7961e85">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e75 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">contextID</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e80 ">
              <p style="margin-bottom:0;">Required</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e85 ">
              <p style="margin-bottom:0;">Contains the sObjectId of the object for which PDF needs to be
                attached.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e75 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">contentVersionId</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e80 ">
              <p style="margin-bottom:0;">Required</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e85 ">
              <p style="margin-bottom:0;">Contains the contentVersionId that corresponds to the Microsoft
                Word DOCX or Microsoft PowerPoint PPTX file to be
                converted.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e75 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">documentTitle</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e80 ">
              <p style="margin-bottom:0;">Required</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e85 ">
              <p style="margin-bottom:0;">Title of the document</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e75 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">attachPdf</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e80 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e85 ">
              <p style="margin-bottom:0;">If true, attaches the generated PDF document to
                contextId</p>
            </td>
          </tr>
        </tbody>
      </table>

The following events occur:

- This component will fire **clmpdfconversiondone** event when the PDF conversion is complete.
- This event can be listened to by siblings or any other LWC outside the template boundary.

## Event Handlers

After PDF conversion is complete and the **contentVersion** is created, this component fires an event called **clmpdfconversiondone**.

The event data contains the details in JSON format with the following keys:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7961e211">
              <p style="margin-bottom:0;">Input Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7961e216">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7961e221">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e211 ">
              <p style="margin-bottom:0;">Id</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e216 ">
              <p style="margin-bottom:0;">Id</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e221 ">
              <p style="margin-bottom:0;">Content Version Id of the generated PDF</p>
            </td>
          </tr>
        </tbody>
      </table>

## Files Included

**clmPdfConverter** includes the following files:

- **clmPdfConverter.html**
- **clmPdfConverter.js**
- **clmPdfConverter.js-meta.xml**

## Other Vlocity and Salesforce Lightning Web Components Included

The **clmPdfConverter** Lightning Web Component extends the Salesforce LightningElement component.

Vlocity Lightning Web Component included:

- pubsub
- utility
- allCustomLabels
- clmUtils
- lwc\_cs\_pdf\_generation\_config (This is a static resource)

Salesforce Lighting Web Components included:

- api
- LightningElement

## Used in Other Vlocity CLM Lightning Web Components

**clmPdfConverter** is included in the **clmOsDocxGenerateDocument** LWC. For details, see [clmOsDocxGenerateDocument Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmosdocxgeneratedocument_lightning_web_component_384166.htm&release=264.0.0&type=5 "Use clmOsDocxGenerateDocument top-level Lightning Web Component (LWC) to generate and attach a Microsoft Word document and .pdf document for a given sObject.").