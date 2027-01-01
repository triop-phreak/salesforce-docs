---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4042a2323a17f113ecb320f49ef49e0536b9115c102bb1a63db0e8daa41372b
title: clmDocumentPreviewer LWC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_clmdocumentpreviewer_lwc_384792.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmdocumentpreviewer_lwc_384792.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 900fe14ed78b5b7bdd12bb31f6c290c022181b5f2df094a838d74d58960b5de3
description: Use this Lightning web component to show the previewer for Microsoft Word and Microsoft PowerPoint documents. This component is referenced in the clmDocxPreviewDocument LWC parent component. This CLM Lightning Web component can be used for showing the previewer with the download buttons. If a document is already attached, the component can either query for the document or access the contentVersionId provided as input.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# clmDocumentPreviewer LWC

Use this Lightning web component to show the previewer for Microsoft Word and Microsoft PowerPoint documents. This component is referenced in the **clmDocxPreviewDocument** LWC parent component. This CLM Lightning Web component can be used for showing the previewer with the download buttons. If a document is already attached, the component can either query for the document or access the contentVersionId provided as input.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for the following users only:

- ​Salesforce Industries Communications, Media, and Energy Spring '20 and later
- Vlocity Insurance Spring '20 and later

## Data Handling

The **clmDocumentPreviewer.html** file displays a document previewer and buttons to download Microsoft Word and Adobe PDF documents.

The **clmDocumentPreviewer.css** file handles styling for **download\_buttons** and **pdf\_viewer** classes.

The **clmDocumentPreviewer.js** file does a lot more.

This file takes the following input parameters:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130135e86">
              <p style="margin-bottom:0;">Input Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130135e91">
              <p style="margin-bottom:0;">Required or Optional?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130135e96">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e86 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">contractVersionID</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e91 ">
              <p style="margin-bottom:0;">Required</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e96 ">
              <p style="margin-bottom:0;">Contains the active contract versionId for which a document is presumed to be attached</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e86 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">contentVersionId</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e91 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e96 ">
              <p style="margin-bottom:0;">If it is not passed, then <strong class="uicontrol">ContractVersionId</strong> is used for querying the content version details</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e86 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">documentTitle</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e91 ">
              <p style="margin-bottom:0;">Required</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e96 ">
              <p style="margin-bottom:0;">Contains the title of the document</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e86 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">downloadFileFormat</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e91 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e96 ">
              <p style="margin-bottom:0;">Download options from Contract Type settings or Omniscript data JSON.</p>
            </td>
          </tr>
        </tbody>
      </table>

If only **contractVersionID** is passed, the component does the following:

- Queries for the attached Microsoft Word document **contentVersionId**
- Gets the **DownloadFileFormat** from the Contract Type settings
- Sets the flags based on **DownloadFileFormat**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130135e215">
              <p style="margin-bottom:0;">Document Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130135e220">
              <p style="margin-bottom:0;"> <strong class="uicontrol">ContractDocumentDownload</strong> Setting</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130135e228">
              <p style="margin-bottom:0;">Download Button Enabled?</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Document Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e215 ">
              <p style="margin-bottom:0;">Microsoft Word DOCX document</p>
            </td>
            <td data-label="ContractDocumentDownload Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e220 ">
              <p style="margin-bottom:0;">word, docx, all, doc</p>
            </td>
            <td data-label="Download Button Enabled?" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e228 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Document Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e215 ">
              <p style="margin-bottom:0;">Microsoft PowerPoint PPTX document</p>
            </td>
            <td data-label="ContractDocumentDownload Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e220 ">
              <p style="margin-bottom:0;">pptx, ppt, all</p>
            </td>
            <td data-label="Download Button Enabled?" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e228 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Document Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e215 ">
              <p style="margin-bottom:0;">PDF document</p>
            </td>
            <td data-label="ContractDocumentDownload Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e220 ">
              <p style="margin-bottom:0;">pdf, all</p>
            </td>
            <td data-label="Download Button Enabled?" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e228 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>
          </tr>
        </tbody>
      </table>

If only **contentVersionId** is passed, the component does the following:

- Dispatches an event to the parent LWC with the event name **clmpreviewloaded**
- Listens/registers to an event from the parent LWC with the event name **clmpdfconversiondone**
- Set the flags based on **DownloadFileFormat**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130135e317">
              <p style="margin-bottom:0;">Document Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130135e322">
              <p style="margin-bottom:0;"> <strong class="uicontrol">ContractDocumentDownload</strong> Setting</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130135e330">
              <p style="margin-bottom:0;">Download Button Enabled?</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Document Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e317 ">
              <p style="margin-bottom:0;">Microsoft Word DOCX document</p>
            </td>
            <td data-label="ContractDocumentDownload Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e322 ">
              <p style="margin-bottom:0;">word, docx, all, doc</p>
            </td>
            <td data-label="Download Button Enabled?" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e330 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Document Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e317 ">
              <p style="margin-bottom:0;">Microsoft PowerPoint PPTX document</p>
            </td>
            <td data-label="ContractDocumentDownload Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e322 ">
              <p style="margin-bottom:0;">word, docx, all, doc</p>
            </td>
            <td data-label="Download Button Enabled?" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e330 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Document Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e317 ">
              <p style="margin-bottom:0;">PDF document</p>
            </td>
            <td data-label="ContractDocumentDownload Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e322 ">
              <p style="margin-bottom:0;">pdf, all</p>
            </td>
            <td data-label="Download Button Enabled?" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e330 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

The Download document format must be passed to the **downloadFileFormat** input attribute when the **contentVersionId** input attribute is passed for this component.

## Event Handler

After the document is loaded and ready for preview and download, this component fires an event called **clmpreviewloaded**.

The event data contains the details in JSON format with the following keys:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130135e418">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130135e423">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130135e428">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e418 ">
              <p style="margin-bottom:0;">isPreviewLoaded</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e423 ">
              <p style="margin-bottom:0;">Boolean</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e428 ">
              <p style="margin-bottom:0;">A boolean parameter that can be used for checking if the preview is loaded</p>
            </td>
          </tr>
        </tbody>
      </table>

This component registers to an event from the parent LWC when the PDF document conversion is done with the event name **clmpdfconeversiondone**.

The event data contains the details in JSON format with the following keys:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130135e468">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130135e473">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130135e478">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e468 ">
              <p style="margin-bottom:0;">Id</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e473 ">
              <p style="margin-bottom:0;">string</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d130135e478 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">contentVersionId</strong> of the attached PDF converted document</p>
            </td>
          </tr>
        </tbody>
      </table>

## Files Included

**clmDocumentPreviwer** includes the following files:

- clmDocumentPreviewer.html
- clmDocumentPreviewer.js
- clmDocumentPreviewer.css
- clmDocumentPreviewer.js-meta.xml

## Other Vlocity and Salesforce Lightning Web Components Included

The **clmDocumentPreviewer** LWC extends the Salesforce LightningElement component.

Vlocity LWCs included:

- pubsub
- utility
- clmUtils
- library and config URL for PDF viewer
- platformResourceLoader
- clmCustomLabels

Salesforce LWCs included:

- api
- track
- LightningElement

## Used in Other Vlocity CLM Lightning Web Components

**clmDocxPreviewDocument** includes this component for the Document viewer and document downloads. For details, see [clmDocxPreviewDocument Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmdocxpreviewdocument_lightning_web_component_384656.htm&release=264.0.0&type=5 "Use this LWC to show thumbnails to allow Microsoft Word or Microsoft PowerPoint downloads.").