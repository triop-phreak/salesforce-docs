---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f7a48b2da365e6e1ad23635b7c21b8f9298d59b0aec2ef28d8ad17328b8e657
title: CLM Lightning Web Components Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_clm_lightning_web_components_overview_384079.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clm_lightning_web_components_overview_384079.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8eb471337ac11fb3f7bdbdf63587fcf051bc40a5baae80da28ab46532452d7e
description: CLM LWCs provide a layered framework that displays, processes, passes, retrieves, and re-displays data.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# CLM Lightning Web Components Overview

CLM LWCs provide a layered framework that displays, processes, passes, retrieves, and re-displays data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for the following users only:

- ​Salesforce Industries Communications, Media, and Energy Fall '20 and later
- Vlocity Insurance Spring '20 and later

Vlocity uses Salesforce's Lightning Web Component technology to create the components that work together to do all these tasks.

These components handle the data, passing it from the services to the UI, taking updates from the UI and passing them to the next service, displaying the newly changed data, and so on.

For Vlocity administrators, the Salesforce Lightning experience determines what they see when they're configuring products, creating rating modules, and developing Omniscripts.

The Lightning Web Components use a standard JSON format that works as the input to services. The Vlocity CLM services output JSON data in the same format.

You can use an Omniscript that uses Lightning Web Components (LWCs) to dynamically generate a document. This feature is available only for documents created from Microsoft Word DOCX or Microsoft PowerPoint PPTX document templates, and only outputs in Microsoft Word DOCX, Microsoft PowerPoint PPTX, and PDF are currently supported. For details, see [Using the docGenerationSample/singleDocxLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singledocxlwc_omniscript_387185.htm&release=264.0.0&type=5 "This Omniscript generates one document from your Microsoft Word DOCX document templates or your Microsoft PowerPoint PPTX document templates. You enter the Object ID, pick a template, select different options for generating, and CLM generates the document.").

You can use an Omniscript that uses LWCs to send generic documents for eSignature. For details, see [Using the GenericDocuSign/sendEsignature Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_the_genericdocusign_sendesignature_omniscript.htm&release=264.0.0&type=5 "The sendEsignature Omniscript sends one or more generic documents (not generated from contracts) to DocuSign for eSignatures. You can send documents generated from other objects, such as quote, order, or opportunity, or send documents from custom objects.").

## Business Value of Lightning Web Components

Lightning web components offer the following advantages:

- Speed. Lighting Web Components let Omniscripts load faster than Angular elements because:
    
    - No need to load libraries
    - Native browser support
- Upgradeability. When you use or extend Vlocity Lightning Web Components, you'll get the latest Vlocity enhancements automatically when you upgrade to new releases.

## Support for Lightning Web Components and Angular

Vlocity supports the use of both Lightning Web Components and Angular in the same org at the same time. Here's how that works:

- Vlocity supports the use of both Angular Omniscripts and Lightning Web Component Omniscripts. So you can keep your existing Angular Omniscripts as-is, while creating and deploying new Omniscripts using Lightning Web Components.
- A single Omniscript cannot use a combination of Angular elements and Lightning Web Components. Each Omniscript you create must use one or the other.

## Contents of a Lightning Web Component

CLM LWCs contain these parts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12017e142">
              <p style="margin-bottom:0;">javascript file (.js)</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12017e147">
              <p style="margin-bottom:0;">Required for all Lightning web components. If the component renders UI, the JS file specifies which HTML file to return if there's more than one. If you extend a component and create your own custom HTML file, you must modify the JS file to return your custom HTML file rather than the base Vlocity HTML file.</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="javascript file (.js)" class="slds-cell-wrap" style="vertical-align:top;" headers="d12017e142 ">
              <p style="margin-bottom:0;">HTML file (.html)</p>
            </td>
            <td data-label="Required for all Lightning web components. If the component renders UI, the JS file specifies which HTML file to return if there's more than one. If you extend a component and create your own custom HTML file, you must modify the JS file to return your custom HTML file rather than the base Vlocity HTML file." class="slds-cell-wrap" style="vertical-align:top;" headers="d12017e147 ">
              <p style="margin-bottom:0;">Required for all LWCs that render UI. Optional for service LWCs.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="javascript file (.js)" class="slds-cell-wrap" style="vertical-align:top;" headers="d12017e142 ">
              <p style="margin-bottom:0;">(Optional) CSS file (.css)</p>
            </td>
            <td data-label="Required for all Lightning web components. If the component renders UI, the JS file specifies which HTML file to return if there's more than one. If you extend a component and create your own custom HTML file, you must modify the JS file to return your custom HTML file rather than the base Vlocity HTML file." class="slds-cell-wrap" style="vertical-align:top;" headers="d12017e147 ">
              <p style="margin-bottom:0;">Some&nbsp;CLM LWCs use CSS files, others don't. The ones that don't have CSS files include formatting in the HTML file.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="javascript file (.js)" class="slds-cell-wrap" style="vertical-align:top;" headers="d12017e142 ">
              <p style="margin-bottom:0;">Configuration file (.js-meta.xml)</p>
            </td>
            <td data-label="Required for all Lightning web components. If the component renders UI, the JS file specifies which HTML file to return if there's more than one. If you extend a component and create your own custom HTML file, you must modify the JS file to return your custom HTML file rather than the base Vlocity HTML file." class="slds-cell-wrap" style="vertical-align:top;" headers="d12017e147 ">
              <p style="margin-bottom:0;">Required for all LWCs.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Extend, Modify, or Replace a Lightning Web Component

To meet your business's specific needs, you can extend the CLM LWCs.

Extend the JavaScript file. You can extend the JS of any Vlocity LWC. In your extension file, you can add to or replace any of the functions and methods in the base Vlocity JS file. When you extend a component this way, your extended component will get all the changes Vlocity makes when you upgrade CLM.

Create your own HTML and/or CSS files. Clone the LWC files, rename the cloned copy, and create your own versions of the HTML and CSS files. If you create your own HTML and CSS files, your LWCs won't uptake any changes to CLM LWC HTML and CSS files. Vlocity recommends that you review the upgraded files to see if there are any changes you want to incorporate into your components. You can use the existing Vlocity LWCs as a guide to create your own custom LWCs.

## Vlocity Base and Omniscript Lightning Web Components

Vlocity has created Lightning Web Components that work with cards and Omniscripts. To learn about these components, start with these topics:

- [LWC Omniscripts](https://help.salesforce.com/s/articleview?id=xcloud.os_create_an_lwc_omniscript.htm&type=5)
- [Omnistudio Vlocity Lightning Web Components](https://help.salesforce.com/s/articleview?id=xcloud.os_omnistudio_lightning_web_components_58153.htm&type=5)

- **[clmOsDocxGenerateDocument Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmosdocxgeneratedocument_lightning_web_component_384166.htm&release=264.0.0&type=5)**  
    Use clmOsDocxGenerateDocument top-level Lightning Web Component (LWC) to generate and attach a Microsoft Word document and .pdf document for a given sObject.
- **[clmOsDocxGenerateWordDocument Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmosdocxgenerateworddocument_lightning_web_component_384448.htm&release=264.0.0&type=5)**  
    Use this top-level Lightning Web Component to generate and attach a Microsoft Word DOCX document or Microsoft PowerPoint PPTX document for any Salesforce object, including contracts, opportunities, quotes, and orders. This LWC contains the following components:
- **[clmDocxPreviewDocument Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmdocxpreviewdocument_lightning_web_component_384656.htm&release=264.0.0&type=5)**  
    Use this LWC to show thumbnails to allow Microsoft Word or Microsoft PowerPoint downloads.
- **[clmDocumentPreviewer LWC](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmdocumentpreviewer_lwc_384792.htm&release=264.0.0&type=5)**  
    Use this Lightning web component to show the previewer for Microsoft Word and Microsoft PowerPoint documents. This component is referenced in the **clmDocxPreviewDocument** LWC parent component. This CLM Lightning Web component can be used for showing the previewer with the download buttons. If a document is already attached, the component can either query for the document or access the contentVersionId provided as input.
- **[clmSelectableItems Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmselectableitems_lightning_web_component_385048.htm&release=264.0.0&type=5)**  
    Use this Lightning Web Component (LWC) to list all the Microsoft Word DOCX document templates or Microsoft PowerPoint PPTX document templates as a selectable item and fire an event when a template is selected.
- **[clmPdfConverter Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmpdfconverter_lightning_web_component_385205.htm&release=264.0.0&type=5)**  
    Use this Lightning Web Component to convert Microsoft Word DOCX documents and Microsoft PowerPoint PPTX documents to PDF documents, and attach them to sObjects.
- **[clmShowThumbnail Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmshowthumbnail_lightning_web_component_385347.htm&release=264.0.0&type=5)**  
    Use this LWC to show thumbnails for Microsoft Word and Microsoft PowerPoint documents.
- **[clmShowPdfThumbnail Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmshowpdfthumbnail_lightning_web_component_385486.htm&release=264.0.0&type=5)**  
    Use this Lightning Web Component to show the thumbnail version for a PDF document based on the input parameters.
- **[clmShowWordPptThumbnail Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmshowwordpptthumbnail_lightning_web_component_385602.htm&release=264.0.0&type=5)**  
    Use this LWC to show thumbnails for Microsoft Word and Microsoft PowerPoint document.
- **[clmUtils Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmutils_lightning_web_component_385708.htm&release=264.0.0&type=5)**  
    This Lightning Web Component is used in other Vlocity CLM Lightning Web Components. However, the **clmUtils** LWC is a service Lightning Web Component. Unlike other LWCs, this LWC has only a configuration and JS files.If you plan to extend any Vlocity CLM LWCs or create your own LWCs to use in Vlocity CLM Omniscripts, you can use the following utilities.
- **[clmOsWebGenerateDocument Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmoswebgeneratedocument_lightning_web_component_386385.htm&release=264.0.0&type=5)**  
    Use clmOsWebGenerateDocument top-level Lightning Web Component to generate and attach a Microsoft Word document and PDF document for a given sObject.