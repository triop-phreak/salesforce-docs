---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2145856790e63306f3e5cf0af85ae43a727c6611f85647f181868440e3cf35e4
title: clmOsDocxGenerateWordDocument Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_clmosdocxgenerateworddocument_lightning_web_component_384448.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmosdocxgenerateworddocument_lightning_web_component_384448.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcfcc51c7b6a9911d75aef6bbfac246586d7835c7122ebe809be189d55d4ab55
description: "Use this top-level Lightning Web Component to generate and attach a Microsoft Word DOCX document or Microsoft PowerPoint PPTX document for any Salesforce object, including contracts, opportunities, quotes, and orders. This LWC contains the following components:"
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# clmOsDocxGenerateWordDocument Lightning Web Component

Use this top-level Lightning Web Component to generate and attach a Microsoft Word DOCX document or Microsoft PowerPoint PPTX document for any Salesforce object, including contracts, opportunities, quotes, and orders. This LWC contains the following components:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for the following users only:

- ​Salesforce Industries Communications, Media, and Energy Winter '20 and later
- Vlocity Insurance Spring '20 and later

- **datasource-query**
- **clm-showtoast**
- **clm-docx-preview-document** For details on this component, see [clmDocxPreviewDocument Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmdocxpreviewdocument_lightning_web_component_384656.htm&release=264.0.0&type=5 "Use this LWC to show thumbnails to allow Microsoft Word or Microsoft PowerPoint downloads.").

You can include this LWC in any Omniscript using the **Custom LWC** element, which generates and attaches a Microsoft Word DOCX document or Microsoft PowerPoint PPTX document directly to the parent object. Currently only Microsoft Word DOCX or Microsoft PowerPoint PPTX document templates are supported.

To generate Microsoft Word and PDF documents together, you can use the **clmOsDocxGenerateDocument** LWC. See [clmOsDocxGenerateWordDocument Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmosdocxgenerateworddocument_lightning_web_component_384448.htm&release=264.0.0&type=5 "Use this top-level Lightning Web Component to generate and attach a Microsoft Word DOCX document or Microsoft PowerPoint PPTX document for any Salesforce object, including contracts, opportunities, quotes, and orders. This LWC contains the following components:").

The thumbnail preview or document preview that allows users to download the document is handled by the child **clmDocxPreviewDocument** LWC.

## Data Handling

The **clmOsDocxGenerateWordDocument.html** file does the following:

- Queries the template details if only template ID is passed
- Displays thumbnail for downloading the document using the **clmDocxPreviewDocument** LWC

The **clmOsDocxGenerateWordDocument.js** file takes the following input parameters:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110711e142">
              <p style="margin-bottom:0;">Input Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110711e147">
              <p style="margin-bottom:0;">Required or Optional?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110711e152">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e142 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">context-id</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e147 ">
              <p style="margin-bottom:0;">Required</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e152 ">
              <p style="margin-bottom:0;">Salesforce Object Id, such as QuoteId, OpportunityId, OrderId, or ContractId</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e142 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">selected-template</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e147 ">
              <p style="margin-bottom:0;">Required</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e152 ">
              <p>Passes the selected template. This input parameter accepts the JSon format of the selected template as shown below.</p>
              <div id="v_contracts_t_clmosdocxgenerateworddocument_lightning_web_component_384448__t_example_json_node_384521"><a name="v_contracts_t_clmosdocxgenerateworddocument_lightning_web_component_384448__t_example_json_node_384521"><!-- --></a>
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
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e142 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">save-object-id</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e147 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e152 ">
              <p style="margin-bottom:0;">sObject Id for which the document needs to be attached. Use when you want to generate a document for the contract, but attach it to the Contract Version.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e142 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">debug</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e147 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e152 ">
              <p style="margin-bottom:0;">Debugs the template query</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e142 ">
              <p style="margin-bottom:0;"> <strong class="uicontrol">document-title</strong>
              </p>
            </td>
            <td data-label="Required or Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e147 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e152 ">
              <p style="margin-bottom:0;">Overrides the default file name of your document</p>
            </td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

You must use kebab case in the Omniscript for property names in order to map to the corresponding global variable in the LWC.

For example, in the Omniscript, you use **selected-template** to map to the LWC **selectedTemplate** global variable.

The **clmOsDocxGenerateWordDocument.js** file does the following:

- Queries the required static resources
- Checks for contextId and template Id, and throws an error if these parameters are missing.
- Parses the input Omniscript Data JSON to generate input parameters for the remote actions
- Uses a remote action **getTokenData**, which return the token data that needs to be merged in the document
- Generates a Microsoft Word document
- Attaches a generated Microsoft Word document based on the element **AttachFileFormat** and its values from the Omniscript
- Displays a download button for the document based on the element **DownloadFileFormat** values from the Omniscript

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

Property names must be in kebab case in the Omniscript in order to map it with the corresponding global variable in the LWC.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110711e341">
                    <p style="margin-bottom:0;">Kebab Case (Omniscript)</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110711e346">
                    <p style="margin-bottom:0;">Camel Case (LWC)</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Kebab Case (Omniscript)" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e341 ">
                    <p style="margin-bottom:0;"> <strong class="uicontrol">selected-template</strong>
                    </p>
                  </td>
                  <td data-label="Camel Case (LWC)" class="slds-cell-wrap" style="vertical-align:top;" headers="d110711e346 ">
                    <p style="margin-bottom:0;"> <strong class="uicontrol">selectedTemplate</strong>
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>

## Event Handler

After a document is generated, an event **docGenContentVersionId** is triggered for other LWCs.

The event data is saved to the Omniscript data JSON. With the Omniscript, you can listen to the **isWordAttachDone** flag to control dependent elements.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

example

Using isWordAttachDone Example

To show the Email Document button only after the document is generated, you can add a filter in the Omniscript with **isWordAttachDone** = true.

![isWordAttachDone = True](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/resources-product/images/iswordattachdone_1.png)

The event data has the following keys:

- **isWordAttachDone** (Boolean) Returns true after document generation is completed.
- **docGenContentVersionId** (String) Content version ID of the generated document.

## Files Included

The **clmOsDocxGenerateWordDocument** LWC includes the following files:

- clmOsDoxGenerateWordDocument.html
- clmOsDocxGenerateWordDocument.js
- clmDocxGenerateWordDocument.js-meta.xml

## Other Vlocity and Salesforce Lightning Web Components Included

The **clmOsDocxGenerateWordDocument** LWC extends the Salesforce LightningElement component.

Vlocity Lightning Web Components included:

- toast
- pubsub
- utility
- clmUtils
- clmCustomLabels
- omniscriptBaseMixin

Salesforce Lightning Web Components included:

- spinner
- api
- track
- LightningElement

## Used in Other Vlocity CLM Lightning Web Components

Child component of the **clmOsDocxGenerateDocument** LWC.