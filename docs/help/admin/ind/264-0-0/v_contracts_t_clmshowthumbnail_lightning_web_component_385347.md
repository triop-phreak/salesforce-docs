---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b10139ccc3c311d822f915e84f845d0a1a476383f3629e9783f4e51142d3425
title: clmShowThumbnail Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_clmshowthumbnail_lightning_web_component_385347.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmshowthumbnail_lightning_web_component_385347.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4e37a5719a0db3d934eb61d12a80c3f487ee744d368818fd72013c5ac8f766d
description: Use this LWC to show thumbnails for Microsoft Word and Microsoft PowerPoint documents.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# clmShowThumbnail Lightning Web Component

Use this LWC to show thumbnails for Microsoft Word and Microsoft PowerPoint documents.

It contains the following components:

- **clm-showtoast**
- **clm-show-word-ppt-thumbnail**

This component is referenced in the **clmDocxPreviewDocument** LWC parent component. This CLM LWC can be used for showing the Microsoft Word and Microsoft PowerPoint thumbnails and the download buttons. If a document is already attached, the component can either query for the document or access **contentVersionId** provided as input.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for the following users only:

- ​Salesforce Industries Communications, Media, and Energy Winter '20 and later
- Vlocity Insurance Spring '20 and later

## Data Handling

- clmShowThumbnail.html
    
    This file does the following:
    
    - Displays an error toast when **validationError** is true
    - Invokes the **ClmShowWordPptThumbnail** component after the word blob is ready for download.
- clmShowThumbnail.js
    
    This file does the following:
    
    Input Parameters
    
    **contentVersionId** (Required) Used for download or queried for content version details
    
    Sets the flags based on downloadFileFormat:
    
    - For Microsoft Word DOCX document, if **ContractDocumentDownloadOption/downloadFileFormat** is equal to any of **word, docx, all, doc**, then the Download button is enabled.
    - For Microsoft PowerPoint PPTX document, if **ContractDocumentDownloadOption/downloadFileFormat** is equal to any of **pptx, ppt, all**, then the Download button is enabled.
    
    **documentTitle** (Required) Title of the document
    
    **downloadFileFormat** (Required) Download options from Contract Type settings or Omniscript Data JSON
    
    clmShowThumbnail.css
    
    This file does the following:
    
    - Handles style for **document-container** class

## Event Handlers

After the content versions and the flags for download file format are resolved, this component fires an event. The event name is **clmpreviewloaded**. These events will be bubbled up to the parent and grandparent components.

The event data contains the details in JSON format with the following keys:

- **isPreviewLoaded** (Boolean) Parameter that can be used for checking if the preview is loaded
- **contractVersionId** (String) Contract version Id of the attached document

## Files Included

**clmShowThumbnail** includes the following files:

- **clmShowThumbnail.html**
- **clmShowThumbnail.js**
- **clmShowThumbnail.css**
- **clmShowThumbnail.js-meta.xml**

## Other Vlocity and Salesforce Lightning Web Components Included

This LWC extends the Salesforce LightningElement component.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Vlocity and Salesforce Lightning Web Components">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123484e278">
              <p style="margin-bottom:0;">Vlocity LWCs Included</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123484e283">
              <p style="margin-bottom:0;">Salesforce LWCs Included</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Vlocity LWCs Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d123484e278 ">
              <p style="margin-bottom:0;">icon</p>
            </td>
            <td data-label="Salesforce LWCs Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d123484e283 ">
              <p style="margin-bottom:0;">spinner</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity LWCs Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d123484e278 ">
              <p style="margin-bottom:0;">toast</p>
            </td>
            <td data-label="Salesforce LWCs Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d123484e283 ">
              <p style="margin-bottom:0;">api</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity LWCs Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d123484e278 ">
              <p style="margin-bottom:0;">pubsub</p>
            </td>
            <td data-label="Salesforce LWCs Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d123484e283 ">
              <p style="margin-bottom:0;">track</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity LWCs Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d123484e278 ">
              <p style="margin-bottom:0;">utility</p>
            </td>
            <td data-label="Salesforce LWCs Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d123484e283 ">
              <p style="margin-bottom:0;">LightningElement</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity LWCs Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d123484e278 ">
              <p style="margin-bottom:0;">clmUtils</p>
            </td>
            <td data-label="Salesforce LWCs Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d123484e283 ">

            </td>
          </tr>
        </tbody>
      </table>

## Used in Other Vlocity CLM Lightning Web Components

The **clmDocxPreviewDocument** LWC includes this component for document downloads. For details, see [clmDocxPreviewDocument Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmdocxpreviewdocument_lightning_web_component_384656.htm&release=264.0.0&type=5 "Use this LWC to show thumbnails to allow Microsoft Word or Microsoft PowerPoint downloads.").