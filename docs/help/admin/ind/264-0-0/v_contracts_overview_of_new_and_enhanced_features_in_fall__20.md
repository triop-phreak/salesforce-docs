---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e015113cc71fd383239bf4a0369cf03e90298a6a90d77e84c74f6eebcb529e7
title: Overview of New and Enhanced Features in Fall '20
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_overview_of_new_and_enhanced_features_in_fall__20.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_overview_of_new_and_enhanced_features_in_fall__20.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c3b010191cb6644a17b8b2db7d18dcf37d4efa43f22a0615f62bdb2cbcf06c6
description: "This release of Contract Lifecycle Management includes the following new features: DocuSign functionality enhancements, document reconciliation enhancements, web template enhancements, asynchronous quote to contract creation process, extended fonts support, document templates for community users."
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Overview of New and Enhanced Features in Fall '20

This release of Contract Lifecycle Management includes the following new features: DocuSign functionality enhancements, document reconciliation enhancements, web template enhancements, asynchronous quote to contract creation process, extended fonts support, document templates for community users.

## DocuSign Functionality Enhancements

You can send documents for eSignature for objects such as quote, opportunity, order, and any custom object. You can use a new sample Omniscript (**Generic DocuSign Send E-Signature**) that you can add to record pages or another Omniscript. For details, see [Set Up Generic Documents For DocuSign eSignature](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_generic_documents_for_docusign_esignature_370946.htm&release=264.0.0&type=5 "You can send documents generated from objects other than contract, such as quote, order, or opportunity, for eSignature through DocuSign.").

## Document Reconciliation Enhancements

CLM supports customer redlined reconciliation of Microsoft Word documents generated from Microsoft Word DOCX templates. For details, see [Reconcile Documents for Microsoft Word DOCX Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_reconcile_documents_for_microsoft_word_docx_templates_380737.htm&release=264.0.0&type=5 "To track changes in documents for Microsoft Word DOCX templates, you must configure custom settings, contract type settings, and set up context sections or clause sections.").

## Clause and Context Section (Document Reconciliation Enhancements)

You can use context sections and clause sections to create areas of the Microsoft Word document that you want to reconcile with changes.

## Reconciliation Details View (Document Reconciliation Enhancements)

For Microsoft Word DOCX templates, you can see sections that were updated and not updated based on whether there were changes. You can see the text marked with the "Track Changes" feature from Microsoft Word.

For Web templates, you can see the sections that were not updated because they were restricted, and CLM displays a message describing that these sections are restricted.

## Web Template Enhancements

Vlocity made the following enhancements to Web templates:

- You have new options of customizing your Word documents created from Web templates. You can select whether to remove a blank line between sections, and you can select line-height spacing within the paragraphs in the sections. These options help you reduce the total size of the Word document that CLM creates. You define these when you create the sections for Web templates. For details, see [Creating a Document Template Section in CLM](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_document_template_section_in_clm_382123.htm&release=264.0.0&type=5 "To generate documents, Web templates use different document sections that you set up to create one document.").
- You can use the PDF generation option called **VlocityClientSide** for Web templates. For details about PDF generation, see [Understanding PDF Conversion in CLM](https://help.salesforce.com/s/articleView?id=ind.v_contracts_understanding_pdf_conversion_in_clm.htm&release=264.0.0&type=5 "Starting with Summer '19, CLM converts generated files to .pdf format using conversion options based on the type of template. CLM uses the PDFGenerationSource custom setting to control what conversion option to use. Based on what you select and the template type you're using, this affects the availability of the documents that you can download and attach after generating documents.").

## Asynchronous Quote To Contract Creation Process

You can streamline creating contracts for large quotes by asynchronously creating contracts in batch processes. CLM provides APIs, Omnistudio Data Mappers, and a sample Omniscript so that you can build your process to fit your business needs. For details, see [Large Quotes to Contracts Overview](https://help.salesforce.com/s/articleView?id=ind.v_contracts_large_quotes_to_contracts_overview_378365.htm&release=264.0.0&type=5 "When you have large quotes with several lines or a large quote with several child quotes, you can asynchronously create contracts for those quotes.").

## Extended Fonts Support

CLM supports the extended fonts Roboto, Robot Mono, Tinos, Noto Sans Thai, MS Mincho (Japanese), MS Gothic (Japanese), and Cousine (Courier New). CLM also supports large size extended fonts (greater than 2.9 MB), such as MS Mincho (Japanese). For details, see [Fonts for Client-Side Document Generation in CLM](https://help.salesforce.com/s/articleView?id=ind.v_contracts_fonts_for_client_side_document_generation_in_clm_373540.htm&release=264.0.0&type=5 "Client-Side document generation supports default fonts, extended fonts, and additional extended fonts for Asian languages.").

## Document Templates For Community Users

You can publish the active document templates for specific community portals to enable community users who have a license to complete document generation with an Omniscript. Go to the **Diagnostics** tab in the Vlocity Installation Assistant called **Publish Document Templates to Community Portal** for details.

- **[Vlocity Intelligence End of Life](https://help.salesforce.com/s/articleView?id=ind.v_contracts_vlocity_intelligence_end_of_life.htm&release=264.0.0&type=5)**  
    September 1, 2020