---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae99163c7e54708cbc6bce2c92f62f4f0a637fd8108931477c8eb0117a22bcf6
title: clmOsWebGenerateDocument Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_clmoswebgeneratedocument_lightning_web_component_386385.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmoswebgeneratedocument_lightning_web_component_386385.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac5b4f2dba644b8e86d351a7a5efc421e7ad45a276da5d207ab72315a748f010
description: Use clmOsWebGenerateDocument top-level Lightning Web Component to generate and attach a Microsoft Word document and PDF document for a given sObject.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# clmOsWebGenerateDocument Lightning Web Component

Use clmOsWebGenerateDocument top-level Lightning Web Component to generate and attach a Microsoft Word document and PDF document for a given sObject.

It contains the following components:

- clmShowtoast
- clmOsWebGenerateWordDocument
- clmDocumentPreviewer
- clmPdfConverter

This LWC can be included in any Omniscript using the **Custom LWC** element, and then generating and attaching a Microsoft Word or PDF document directly to the parent object.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

The **clmOsWebGenerateDocument** LWC supports only Vlocity Web templates.

## Data Handling for clmOsWebGenerateDocument

The **clmOsWebGenerateDocument.html** file does the following:

- Invokes **clmOsWebGenerateWordDocument** component for generating a Microsoft Word Document and handling the preview of the document
- Invokes **clmPdfConverter** component for generating the PDF document and firing the event for generating the PDF document.
- Invokes **clmDocumentPreviewer** component for showing the previewer/thumbnail.

The **clmOsWebGenerateDocument.html** file takes the following input parameters:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77588e105">
              <p style="margin-bottom:0;">Input Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77588e110">Required or Optional?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77588e112">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e105 ">
              <strong class="uicontrol">context-id</strong>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e110 ">Required</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e112 ">
              <p>SObjectId, such as QuoteId, OpportunityId, OrderId, or ContractID</p>
              <p style="margin-bottom:0;">If the
                <strong class="uicontrol">context-id</strong> is
                <strong class="uicontrol">null</strong>, the file looks for the
                <strong class="uicontrol">context-id</strong> in the data JSON of the
                Omniscript, which is set in the <strong class="uicontrol">Set
                  Values</strong> step.
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e105 ">
              <strong class="uicontrol">template-id</strong>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e110 ">Required</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e112 ">Mandatory to pass the selected template.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e105 ">
              <strong class="uicontrol">document-title</strong>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e110 ">Optional</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e112 ">Overrides the default document name of your document</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e105 "><strong class="uicontrol">keep-intermediate</strong></td>

            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e110 ">Optional</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e112 ">Specifies whether intermediate DOCX or PPTX files generated for
              PDF conversion are retained. When both attachFileFormat and
              downloadFileFormat are set to pdf, setting keep-intermediate=false,
              the system deletes the intermediate file after conversion, helping
              reduce storage usage. This parameter applies to singleDocxLwc,
              singleWebLwc, and multiDocxLwc Omniscripts through the LWCs
              ClmOsDocxGenerateDocument, ClmOsWebGenerateDocument, and
              ClmOsMultiDocxGenerateDocument. By default, keep-intermediate is set
              to true, preserving existing behavior.</td>

          </tr>
        </tbody>
      </table>

The **clmOsWebGenerateDocument.html** file parses through the Omniscript data JSON to extract **attachFileFormat** and **downloadFileFormat**.

- Based on **attachFileFormat** values, the document (Word, PDF, or both) is attached.
- Based on **downloadFileFormat** values, the **Download** button for the document is displayed or not.

## Event Handlers for clmOsWebGenerateDocument

After a Microsoft Word document is generated, an event named **clmdocgencomplete** is triggered for other LWCs.

After a PDF document is generated, an event named **clmpdfconversiondone** is triggered for other LWCs.

With the Omniscript, you can listen to the flag **isWordAttachDone**, which controls dependent elements. The event data is saved to the Omniscript data JSON.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

example

Using isWordAttachDone Example

To show the **Email Document** button only after the document is generated, you can add a filter in the Omniscript with **isWordAttachDone** = true

![Email word document with the filter Is word attach done.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/resources-product/images/iswordattachdone_1.png)

With the Omniscript, you can listen to the flag **isPDFAttachDone**, which controls dependent elements.

The event details JSON format is saved to the Omniscript data JSON.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

example

Using isPDFAttachDone Example

To show the **Email PDF Document** button only after the document is generated, you can add a filter in the Omniscript with **isPDFAttachDone** = true.

![Email pdf document with the filter Is pdf attach done.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/ispdfattachdone.png)

## Event Details JSON Format for clmOsWebGenerateDocument

**clmdocgencomplete** The event data for the Microsoft Word document has the following keys.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77588e296">
              <p style="margin-bottom:0;">Flag</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77588e301">
              <p style="margin-bottom:0;">Variable</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77588e306">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e296 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">isWordAttachDone</strong>
              </p>
            </td>
            <td data-label="Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e301 ">
              <p style="margin-bottom:0;">Boolean</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e306 ">
              <p style="margin-bottom:0;">Returns true after the Microsoft Word document generation is complete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e296 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">docGenContentVersionId</strong>
              </p>
            </td>
            <td data-label="Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e301 ">
              <p style="margin-bottom:0;">String</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e306 ">
              <p style="margin-bottom:0;">Content Version Id of the generated Microsoft Word document</p>
            </td>
          </tr>
        </tbody>
      </table>

**clmpdfconversiondone** The event data for the PDF document has the following keys.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77588e364">
              <p style="margin-bottom:0;">Flag</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77588e369">
              <p style="margin-bottom:0;">Variable</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77588e374">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e364 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">isPDFAttachDone</strong>
              </p>
            </td>
            <td data-label="Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e369 ">
              <p style="margin-bottom:0;">Boolean</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e374 ">
              <p style="margin-bottom:0;">Returns true after the PDF document generation is complete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e364 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">pdfGenContentVersionId</strong>
              </p>
            </td>
            <td data-label="Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e369 ">
              <p style="margin-bottom:0;">String</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77588e374 ">
              <p style="margin-bottom:0;">Content Version Id of the generated PDF document</p>
            </td>
          </tr>
        </tbody>
      </table>

## Files Included for clmOsWebGenerateDocument

**clmOsDocxGenerateDocument** includes the following files:

- **clmOsWebGenerateDocument.html**
- **clmOsWebGenerateDocument.js**
- **clmOsWebGenerateDocument.js-meta.xml**

## Other Vlocity and Salesforce Lightning Web Components Included for clmOsWebGenerateDocument

The **clmOsWebGenerateDocument** LWC extends the Salesforce LightningElement component.

Vlocity Lightning Web components included:

- toast
- pubsub
- OmniscriptBaseMixin

Salesforce Lightning Web components included:

- spinner
- api
- track
- LightningElement

## Used in Other Vlocity CLM Lightning Web Components for clmOsWebGenerateDocument

None. It’s a top-level component.