---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3b765ab8a81447c1716225cdd099f78ae332c944fca94624f6fbd3e022fe672
title: Overview of New and Enhanced Features in Spring '20
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_overview_of_new_and_enhanced_features_in_spring__20.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_overview_of_new_and_enhanced_features_in_spring__20.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9f8305c6372eb2dab5efa8b958d874cada278252610cfa6a4e64df49ef13cb0
description: This release of Contract Lifecycle Management includes the following new features related to lightning web components for Omniscript use, clmOSDocxGenerateDocument, clmDocumentPreviewer, clmPdfConverter, and clmShowPdfThumbnail.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Overview of New and Enhanced Features in Spring '20

This release of Contract Lifecycle Management includes the following new features related to lightning web components for Omniscript use, clmOSDocxGenerateDocument, clmDocumentPreviewer, clmPdfConverter, and clmShowPdfThumbnail.

## Lightning Web Components for Omniscript Use

You can use the following new Lightning Web Components (LWCs) in an Omniscript. For details about using LWCs in CLM, see [CLM Lightning Web Components Overview](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clm_lightning_web_components_overview_384079.htm&release=264.0.0&type=5 "CLM LWCs provide a layered framework that displays, processes, passes, retrieves, and re-displays data.").

## clmOSDocxGenerateDocument

This is a top-level LWC to generate and attach a Microsoft Word document and PDF document for a given sObject. For details, see [clmOsDocxGenerateDocument Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmosdocxgeneratedocument_lightning_web_component_384166.htm&release=264.0.0&type=5 "Use clmOsDocxGenerateDocument top-level Lightning Web Component (LWC) to generate and attach a Microsoft Word document and .pdf document for a given sObject.").

## clmDocumentPreviewer

This LWC shows the previewer of Microsoft Word documents. For details, see [clmDocumentPreviewer LWC](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmdocumentpreviewer_lwc_384792.htm&release=264.0.0&type=5 "Use this Lightning web component to show the previewer for Microsoft Word and Microsoft PowerPoint documents. This component is referenced in the clmDocxPreviewDocument LWC parent component. This CLM Lightning Web component can be used for showing the previewer with the download buttons. If a document is already attached, the component can either query for the document or access the contentVersionId provided as input.").

## clmPdfConverter

This LWC converts Microsoft Word DOCX and Microsoft PowerPoint PPTX documents to PDF documents and attaches them to sObjects. For details, see [clmPdfConverter Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmpdfconverter_lightning_web_component_385205.htm&release=264.0.0&type=5 "Use this Lightning Web Component to convert Microsoft Word DOCX documents and Microsoft PowerPoint PPTX documents to PDF documents, and attach them to sObjects.").

## clmShowPdfThumbnail

This LWC shows the thumbnail version for a PDF document based on input parameters. For details, see [clmShowPdfThumbnail Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clmshowpdfthumbnail_lightning_web_component_385486.htm&release=264.0.0&type=5 "Use this Lightning Web Component to show the thumbnail version for a PDF document based on the input parameters.").