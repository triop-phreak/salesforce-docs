---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09c471768e07b9757d59eda423e4428fb125d59c365a349766d39fac0d945276
title: clmShowPdfThumbnail Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_clmshowpdfthumbnail_lightning_web_component_385486.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmshowpdfthumbnail_lightning_web_component_385486.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e725d9cf93780f2db0af26c6a48e8a22a3b3398a4c10be4983269856bc9ed5a4
description: Use this Lightning Web Component to show the thumbnail version for a PDF document based on the input parameters.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# clmShowPdfThumbnail Lightning Web Component

Use this Lightning Web Component to show the thumbnail version for a PDF document based on the input parameters.

It contains the following components:

- **button**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for the following users only:

- ​Salesforce Industries Communications, Media, and Energy Spring '20 and later
- Vlocity Insurance Spring '20 and later

This component is referenced in **clmShowThumbnail** LWC parent component.

## Data Handling

The **clmShowPdfThumbnail.html** file does the following:

- Displays only the thumbnail without the download button if the setup value of **downloadFileFormat** in Omniscripts is set to **None** or **docx/word**
- Displays the PDF thumbnail and the download button if the setup value of **downloadFileFormat** in Omniscripts is set to **All** or **pdf**

The **clmShowPdfThumbnail.css** file handles styling for the thumbnail.

The **clmShowPdfThumbnail.js** file takes the following input parameters:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125318e126">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125318e131">
              <p style="margin-bottom:0;">Required or Optional?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125318e136">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d125318e126 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">contentVersionId</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d125318e131 ">
              <p style="margin-bottom:0;">Required</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d125318e136 ">
              <p style="margin-bottom:0;">Content Version ID of the PDF file to be downloaded</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d125318e126 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">showPdfDownload</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d125318e131 ">
              <p style="margin-bottom:0;">Required</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d125318e136 ">
              <p style="margin-bottom:0;">Enables or hides the download button. The default is false, which hides the download button.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Files Included

The **clmShowPdfThumbnail** includes the following files:

- **clmShowPdfThumbnail.html**
- **clmShowPdfThumbnail.js**
- **clmShowPdfThumbnail.css**
- **clmShowPdfThumbnail.js-meta.xml**

## Other Vlocity and Salesforce Lightning Web Components Included

The **clmShowThumbnail** LWC extends the Salesforce LightningElement component.

Vlocity LWCs included:

- icon
- pubsub
- utility
- clmUtils

Salesforce LWCs included:

- api
- track
- LightningElement

## Used in Other Vlocity CLM Lightning Web Components

**clmShowThumbnail** includes this component for document downloads. For details, see [clmShowThumbnail Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmshowthumbnail_lightning_web_component_385347.htm&release=264.0.0&type=5 "Use this LWC to show thumbnails for Microsoft Word and Microsoft PowerPoint documents.").