---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02d457e267b12b8310213a5f89015ec803788bcc0dd7d96b44bdd54b7491080b
title: Overview of New and Enhanced Features in Winter '20
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_overview_of_new_and_enhanced_features_in_winter__20.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_overview_of_new_and_enhanced_features_in_winter__20.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f621a880f11c6fd747fabcbce14ae0ee273597f86ed64f7d07d0115eb2c93db
description: This release of Contract Lifecycle Management includes the following new features related to CLM for partners, single document generation Omniscript (LWC), multiple document generation Omniscript, single document generation Omniscript, and document generation plus (Beta).
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Overview of New and Enhanced Features in Winter '20

This release of Contract Lifecycle Management includes the following new features related to CLM for partners, single document generation Omniscript (LWC), multiple document generation Omniscript, single document generation Omniscript, and document generation plus (Beta).

## CLM for Partners

Your partner community user can now access the same CLM functionality as your internal end users. For example, if a communications or utility provider has partners such as brokers, dealers or agents who sell services on behalf of them, these users can create and manage contracts from the provider’s partner community. Partner community users can generate contract documents, create different versions, approve contract documents, create frame agreements, and so on. See [Partner Communities Overview](https://help.salesforce.com/s/articleView?id=ind.v_contracts_partner_communities_overview_373952.htm&release=264.0.0&type=5 "You can set up your partner community user to access the same CLM functionality as your internal end users. For server-side document generation to work, the execution mode for Integration Procedure must be set to Synchronous. Otherwise, document generation will fail for digital experience users.").

## Single Document Generation Omniscript (LWC)

You can use a new Omniscript that uses a Lightning Web Component (LWC) to dynamically generate a document. This feature is available only for documents created from Microsoft Word DOCX and Microsoft PowerPoint PPTX document templates, and only outputs in Microsoft Word DOCX and Microsoft PowerPoint PPTX are currently supported. You can embed this LWC in your own components, or you can use it for different objects. For example, you can embed this LWC Omniscript in the Quotes page. See [Using the docGenerationSample/singleDocxLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singledocxlwc_omniscript_387185.htm&release=264.0.0&type=5 "This Omniscript generates one document from your Microsoft Word DOCX document templates or your Microsoft PowerPoint PPTX document templates. You enter the Object ID, pick a template, select different options for generating, and CLM generates the document.").

## Multiple Document Generation Omniscript

Using a new Omniscript, you can generate documents from more than one document template at the same time. Then you can create a package of documents that you can convert into a single PDF file. This feature is available only for documents created from Microsoft Word DOCX document templates or Microsoft PowerPoint PPTX document templates. See [Using the docGenerationSample/multiDocxVF Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_multidocxvf_omniscript_387611.htm&release=264.0.0&type=5 "This Omniscript generates documents from your Microsoft Word templates or your Microsoft PowerPoint templates. In addition, this Omniscript can generate documents from more than one document template at a time. You enter the Object ID, pick a template, select different options for generating, and CLM generates the document.").

## Single Document Generation Omniscripts

You can use two new Omniscripts: one for Web document templates and one for Microsoft Word DOCX document templates and Microsoft PowerPoint PPTX document templates. These are based on the existing Generic Document Generation Omniscript, but now they are separated according to the type of document template. This means you can more easily clone and reuse them based on the specific type of document template you’d like to implement. See [Using the docGenerationSample/singleDocxVF Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singledocxvf_omniscript_387431.htm&release=264.0.0&type=5 "This Omniscript generates documents from your Microsoft Word DOCX templates or your Microsoft PowerPoint PPTX templates. You enter the Object ID, pick a template, select different options for generating, and the Omniscript generates the document.") and [Using the docGenerationSample/singleWebVF Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singlewebvf_omniscript_387811.htm&release=264.0.0&type=5 "This Omniscript generates documents from your Web templates. You enter the Object ID, pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.").

## Document Generation Plus (Beta)

You can generate documents from Microsoft Word DOCX document templates and convert them to PDF using document generation services hosted on AWS called **Document Generation Plus**. However, this feature is currently in beta release only and limited to those customers participating in the beta.