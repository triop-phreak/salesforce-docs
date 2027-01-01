---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25878797d10451985dd79ac29cc4d03d3928be3f0b54460baf66d2597106f74c
title: Overview of New and Enhanced Features in Summer '19
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_overview_of_new_and_enhanced_features_in_summer__19.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_overview_of_new_and_enhanced_features_in_summer__19.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb3cafa610fb54ee8c1bd14d45e18ef4b0ae54279a9c520ae9a5bb2a489bf646
description: "This release of Contract Lifecycle Management includes the following new features: Vlocity Installation Assistant, Vlocity Client-Side PDF Converter, Embedded Document Viewer, Document Attachments, and Contract Documents Automatically Created For DOCX Templates."
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Overview of New and Enhanced Features in Summer '19

This release of Contract Lifecycle Management includes the following new features: Vlocity Installation Assistant, Vlocity Client-Side PDF Converter, Embedded Document Viewer, Document Attachments, and Contract Documents Automatically Created For DOCX Templates.

## Vlocity Installation Assistant

You can use a tool called the Installation Assistant to help with post-install or post-upgrade steps for CLM. The Installation Assistant has a list of all the steps and procedures you need to complete. Some steps are automated, and some steps you must still complete manually. To access the Installation Assistant, click **Vlocity Installation Assistant** in the App Launcher. For details on how to use the Installation Assistant, see [Vlocity Installation Assistant](https://help.salesforce.com/s/articleview?id=ind.comms_vlocity_installation_assistant.htm&type=5).

## Vlocity Client-Side PDF Converter

A new client-side converter can generate PDF file output for DOCX documents, PPTX documents, and Web documents generated in batch mode. This option is not available for Web templates created in non-batch mode. Vlocity continues to support the Salesforce utilities that convert documents to PDF, although Vlocity does not recommend using this in the future. This feature is controlled by the custom setting "PdfGenerationSource." If you are upgrading, your custom setting continues to use the Salesforce option. If you are installing for the first time, the custom setting uses the new Vlocity client side converter. For details, see [Understanding PDF Conversion in CLM](https://help.salesforce.com/s/articleView?id=ind.v_contracts_understanding_pdf_conversion_in_clm.htm&release=264.0.0&type=5 "Starting with Summer '19, CLM converts generated files to .pdf format using conversion options based on the type of template. CLM uses the PDFGenerationSource custom setting to control what conversion option to use. Based on what you select and the template type you're using, this affects the availability of the documents that you can download and attach after generating documents.").

Also, you can download the contract documents in PDF by using the contract type setting ContractDocumentDownload. For details, see [Vlocity CLM Custom Settings](https://help.salesforce.com/s/articleView?id=ind.v_contracts_vlocity_clm_custom_settings_368284.htm&release=264.0.0&type=5 "There are two types of custom settings—those you set for the entire org and those you set at the Contract Type level. This table summarizes the Vlocity CLM Custom Settings.").

## Embedded Document Viewer

You can preview contract documents after generating contracts or other documents, such as documents generated from the Generic Documentation Generation Omniscript. This also allows you to use PDF functionality, such as scrolling through pages, searching, and so on. If you do not want to use the preview, you can change your contract type setting PdfViewer. For details, see [Vlocity CLM Custom Settings](https://help.salesforce.com/s/articleView?id=ind.v_contracts_vlocity_clm_custom_settings_368284.htm&release=264.0.0&type=5 "There are two types of custom settings—those you set for the entire org and those you set at the Contract Type level. This table summarizes the Vlocity CLM Custom Settings.").

## Document Attachments

You use the new contract type setting ContractDocumentAttachOption to set the file format of the contract documents that CLM attaches after you generate contracts and check them in. After you install or upgrade, the default setting is Word. You can set it to Word or PDF or include both. For details, see [Attaching a Document to a Contract Document](https://help.salesforce.com/s/articleView?id=ind.v_contracts_attaching_a_document_to_a_contract_document_369087.htm&release=264.0.0&type=5 "The contents of an attached contract document must always be synchronized with the checked in, online version. Every document version must have a system-generated document attached to it. When an online contract document is finalized—checked in, generated, or imported—Vlocity CLM automatically generates a document in Microsoft Word, PDF, or both and attaches it to the latest contract version.").

For contracts generated with the Generic Document Generation Omniscript, you can use a new value setting called attachFileFormat that sets the format of the contract documents that CLM attaches (PDF, DOCX, PPTX). For details, see [Customizing the Generic Document Generation Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_customizing_the_generic_document_generation_omniscript.htm&release=264.0.0&type=5 "The Generic Document Generation Omniscript applies to JSON-based templates only. Read about each step and how Vlocity designed the Omniscript to work. You can clone and modify it as needed, and launch it from any page or from any record.").

When you create contracts automatically from quotes, opportunities, or orders, you can control the format of the contract documents with the contract type setting AutoGenerateDocFileType. For details, see [Vlocity CLM Custom Settings](https://help.salesforce.com/s/articleView?id=ind.v_contracts_vlocity_clm_custom_settings_368284.htm&release=264.0.0&type=5 "There are two types of custom settings—those you set for the entire org and those you set at the Contract Type level. This table summarizes the Vlocity CLM Custom Settings.").

## Contract Documents Automatically Created For DOCX Templates

CLM supports automatic generation of contract documents when you use DOCX templates as the default template. Previously CLM supported only Web templates.