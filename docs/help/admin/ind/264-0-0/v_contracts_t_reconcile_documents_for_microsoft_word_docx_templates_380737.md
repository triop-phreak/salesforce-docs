---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50d89336b99b5ba3134cc7b92a9169f2fc92de1e4d5997051d5d22527be03945
title: Reconcile Documents for Microsoft Word DOCX Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_reconcile_documents_for_microsoft_word_docx_templates_380737.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_reconcile_documents_for_microsoft_word_docx_templates_380737.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d766e9dedacfe6e308b7447d249161cdb8bad9ddd74be56cf72300d6240bc81
description: To track changes in documents for Microsoft Word DOCX templates, you must configure custom settings, contract type settings, and set up context sections or clause sections.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Reconcile Documents for Microsoft Word DOCX Templates

To track changes in documents for Microsoft Word DOCX templates, you must configure custom settings, contract type settings, and set up context sections or clause sections.

First, set up context sections or clause sections for your documents. Then, configure contract type settings for document sections and details for tracking changes.

## Set Up Context Sections and Clause Sections

You must set up sections in your documents before you can reconcile different versions. If you don't set up sections, CLM is not able to track any changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

Images inside sections are not supported. CLM ignores images during the reconciliation process, and does not display the image if you include one in a section.

## Context Sections

Context sections are useful when you have text that is specific to a document and not generally applicable to other documents. You define the start and end of these sections with by using tokens. For details, see [Create a Context Section](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_create_a_context_section_380810.htm&release=264.0.0&type=5 "Use context sections to mark and track changes to text areas in a Microsoft Word document. By setting up these context sections, you can see when reviewers make changes in later versions of the document.").

## Clause Sections

Clause sections are useful when you have text used often by everyone at your company, such as legal clauses. You define clause sections by creating clauses in the Vlocity Document Clause library so you want to avoid maintaining a large amount of clauses.

After you add clauses, CLM creates clause sections automatically based on the clause tokens you set up in the Microsoft Word file. For details, see [Using Tokens for Document Clauses in Microsoft Word Files](https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_tokens_for_document_clauses_in_microsoft_word_files_370149.htm&release=264.0.0&type=5 "To use tokens for document clauses in Microsoft Word files, first define short names for the clauses, then insert the tokens in the files.").

- **[Configure Contract Type Settings](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_configure_contract_type_settings_380756.htm&release=264.0.0&type=5)**  
    You must change the setup value to **Yes** for certain contract type settings for reconciling Microsoft Word documents from Microsoft DOCX Word templates.