---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da02f134bced29c31d499544db611459b7562b64085aa7d38bdeeabcad2640ac
title: clmOsDocxGenerateDocument Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_clmosdocxgeneratedocument_lightning_web_component_384166.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmosdocxgeneratedocument_lightning_web_component_384166.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 127310007a2a08c8f05103b3a9547b0cf0ba6492810144cf7f80096a69cd0054
description: Use clmOsDocxGenerateDocument top-level Lightning Web Component (LWC) to generate and attach a Microsoft Word document and .pdf document for a given sObject.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# clmOsDocxGenerateDocument Lightning Web Component

Use clmOsDocxGenerateDocument top-level Lightning Web Component (LWC) to generate and attach a Microsoft Word document and .pdf document for a given sObject.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for the following users only:

- ​Salesforce Industries Communications, Media, and Energy Spring '20 and later releases.
- Vlocity Insurance Spring '20 and later releases.

It contains the following components:

- clmShowtoast
- clmOsDocxGenerateWordDocument
- clmPdfConverter

To include this LWC in any Omniscript, use the **Custom LWC** element and then generate and attach a Microsoft Word document directly to the parent object.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

The **clmOsDocxGenerateDocument** LWC supports only Microsoft Word DOCX templates.

## Component LifeCycle for clmOsDocxGenerateDocument

You can play the video that demonstrates how the CLM LWCs work together. This is only a sample of how you can configure the CLM LWCs. You can configure them in other ways; for example, you can configure the **clmpdfconversiondone** event to be listened to by any LWC in any order.

- The **clmOsDocxGenerateDocument** LWC invokes the **clmDocxGenerateWordDocument** LWC for Microsoft Word document generation.
- The **clmDocxGenerateWordDocument** LWC invokes the **clmDocxPreviewDocument** LWC to load the Microsoft Word document.
    
    At the same time, the **clmDocxGenerateWordDocument** LWC triggers the **clmPdfConverter** LWC if a PDF attachment or PDF download is required.
- The **clmPdfConverter** LWC fires the **clmpdfconversiondone** event as soon as the PDF content is available.
- The **clmShowThumbnail** LWC and the **clmDocumentPreviewer** LWC listens to the **clmpdfconversiondone** event, and enable the Download Word or Download PDF button.

## Data Handling for clmOsDocxGenerateDocument

The **clmOsDocxGenerateDocument.html** file does the following:

- Invokes **clmOsDocxGenerateWordDocument** component for generating a Microsoft Word Document and handling the preview of the document
- Invokes **clmPdfConverter** LWC for generating the PDF document and firing the event for generating the PDF document.

The **clmOsDocxGenerateDocument.js** file takes the following input parameters:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78642e163">
              <p style="margin-bottom:0;">Input Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78642e169">
              <p style="margin-bottom:0;">Required or Optional?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78642e175">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d78642e163 ">
              <strong class="uicontrol">context-id</strong>
            </td>

            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d78642e169 ">Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78642e175 ">
              <p>SObjectId, such as QuoteId, OpportunityId, OrderId or
                ContractID</p>
              <p style="margin-bottom:0;">If the <strong class="uicontrol">context-id</strong> is
                <strong class="uicontrol">null</strong>, the file looks for the
                <strong class="uicontrol">context-id</strong> in the data JSON of the
                Omniscript, which is set in the <strong class="uicontrol">Set
                  Values</strong> step.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d78642e163 ">
              <strong class="uicontrol">selected-template</strong>
            </td>

            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d78642e169 ">Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78642e175 ">
              <p>Passes the selected template. This parameter accepts the JSON
                format of the selected template as follows. For capturing
                selectedTemplate details, see <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmselectableitems_lightning_web_component_385048.htm&amp;release=264.0.0&amp;type=5" title="Use this Lightning Web Component (LWC) to list all the Microsoft Word DOCX document templates or Microsoft PowerPoint PPTX document templates as a selectable item and fire an event when a template is selected.">clmSelectableItems Lightning Web
                  Component</a>.</p>
              <div id="v_contracts_t_clmosdocxgeneratedocument_lightning_web_component_384166__t_example_json_node_384292"><a name="v_contracts_t_clmosdocxgeneratedocument_lightning_web_component_384166__t_example_json_node_384292"><!-- --></a>
                <p><strong>Example JSON Node</strong></p>
                <div>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">"selectedTemplate": {
    "Name": "__NewTemplate",
    "Id": "a0Xf4000009I0chEAC",
    "VersionNumber": 1,
    "TemplateType": "Microsoft Word .DOCX Template"
  }</code></pre>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d78642e163 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">debug</strong>
              </p>
            </td>

            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d78642e169 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78642e175 ">Displays the debug statement for the template query when turned
              on</td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d78642e163 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">document-title</strong>
              </p>
            </td>

            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d78642e169 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78642e175 ">Overrides the default document name of your document</td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d78642e163 "><strong class="uicontrol">keep-intermediate</strong></td>

            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d78642e169 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78642e175 ">Specifies whether intermediate DOCX or PPTX files generated for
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

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

You must use kebab case in the Omniscript for property names in order to map to the corresponding global variable in the LWC.

For example, in the Omniscript, you use **selected-template** to map to the LWC **selectedTemplate** global variable.

This component parses through the Omniscript data JSON to extract **attachFileFormat** and **downloadFileFormat**.

- Based on **attachFileFormat** values, the document (Word, PDF, or both) will be attached.
- Based on **DownloadFileFormat** values, the Download button for the document will be displayed or not.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note For Vlocity package orgs, you can hide the delete icon and the download message that appear in the document preview after a document is generated. From Setup, go to Custom Settings, find Contract Management Configuration Setup, click **Manage**, and set ShowDeleteIcon to **No** and ShowDownloadGuidance to **No**. If you don't see these parameters, add them and set the value to No.

## Event Handlers for clmOsDocxGenerateDocument

After a Microsoft Word document is generated, an event name **clmdocgencomplete** is triggered for other LWCs.

After a PDF document is generated, an event name **clmpdfconversiondone** is triggered for other LWCs.

With the Omniscript, you can listen to the flag **isWordAttachDone**, which controls dependent elements. The event data is saved to the Omniscript data JSON.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

example

Using isWordAttachDone Example

To show the Email Document button only after the document is generated, you can add a filter in the Omniscript with **isWordAttachDone** = true.

With the Omniscript, you can listen to the flag **isPDFAttachDone**, which controls dependent elements.

The event details JSON format is saved to the Omniscript data JSON.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

example

Using isPDFAttachDone Example

To show the Email PDF Document button only after the document is generated, you can add a filter in the Omniscript with **isPDFAttachDone** = true.

![isPDFAttachDone = True](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/ispdfattachdone.png)

## Event Details JSON Format for clmOsDocxGenerateDocument

**clmdocgencomplete** The event data for the Microsoft Word document has the following keys.

  
| Flag | Variable | Description |
| --- | --- | --- |
| isWordAttachDone | Boolean | Returns true after the Microsoft Word document generation is complete. |
| docGenContentVersionId | String | Content Version Id of the generated Microsoft Word document. |

**clmpdfconversiondone** The event data for the PDF document has the following keys.

  
| Flag | Variable | Description |
| --- | --- | --- |
| isPDFAttachDone | Boolean | Returns true after the PDF document generation is complete. |
| pdfGenContentVersionId | String | Content Version Id of the generated PDF document. |

## Files Included for clmOsDocxGenerateDocument

**clmOsDocxGenerateDocument** includes the following files:

- **clmOsDocxGenerateDocument.html**
- **clmOsDocxGenerateDocument.js**
- **clmOsDocxGenerateDocument.js-meta.xml**

## Other Vlocity and Salesforce Lightning Web Components Included for clmOsDocxGenerateDocument

The **clmOsDocxGenerateDocument** LWC extends the Salesforce LightningElement component.

Vlocity Lightning Web components included:

- toast
- pubsub
- OmniscriptBaseMixin

Salesforce Lightning Web components included:

- spinner
- api
- track
- LightningElement

## Used in Other Vlocity CLM Lightning Web Components for clmOsDocxGenerateDocument

None. This is a top-level component.