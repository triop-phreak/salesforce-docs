---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7210a7318ce365808d2863db33ad3d573bf6910f2947e54b6cadc87c5f69cf59
title: Clauses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clauses_370044.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clauses_370044.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8974fc8a0e56f4ca23c39948cdc9f516767e5b0fa734ecec981d1e7bb7766491
description: Clauses specify a contract’s legal language and provisions, such as payment and warranty information. A clause typically contains one or more paragraphs of text, which is the clause content. For example, a payment clause may contain text that describes the terms of payment.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Clauses

Clauses specify a contract’s legal language and provisions, such as payment and warranty information. A clause typically contains one or more paragraphs of text, which is the clause content. For example, a payment clause may contain text that describes the terms of payment.

A clause is the smallest building block in a contract. Clauses are the typical contract language you define for your organization, such as terms and conditions and other legal statements.

You create contract clauses, each with its own unique ID and description. Clauses support variables that are replaced when the clause is added to the contract. You can associate each clause with one or more products and one or more contract templates.

You can create clauses in any sequence, and then use document templates to place the clauses in the correct sequence.

Each term or condition is a record in the clause library. The contract administrator can manage clauses in the clause library. Using the clause library, you can create reusable clauses that contain regular text and variables, or tokens.

You can insert variables in a clause. Variables are placeholders for information from Salesforce fields. For example, you can insert a contact variable that retrieves data from the Contract Name field. Variables are also known as tokens. For more information, see [Mapping Tokens in a Section](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_mapping_tokens_in_a_section_383691.htm&release=264.0.0&type=5 "Tokens, also known as variables, contain are placeholders for information from Salesforce fields or an input JSON source data structure. For example, you can insert a contact token that retrieves data from the Contract Name field or from a Omnistudio Data Mapper. Vlocity CLM generates the contract document by merging mapped contract data into the template, replacing tokens, and applying conditional logic to each contract section in the template.").

Attention Formatted clauses don't support the dynamic rendering of images.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

Clauses apply only to Vlocity Web Templates. In ​Salesforce Industries Communications, Media, and Energy Winter '18, Minor release, Version 101.2.900.151, to add clauses to a Microsoft Word document template, add them to the document on which the template is based. Fore more information, see [Creating a Microsoft Word or Microsoft PowerPoint Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_microsoft_word_or_microsoft_powerpoint_template_380211.htm&release=264.0.0&type=5 "Using Microsoft Word or Microsoft PowerPoint, create documents that contain formatted text, including tables of contents, tables, paragraphs, columns, and images. You can also include tokens, or variables, to merge data from a JSON source when you generate the document.").

- **[Creating a Clause](https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_clause_370058.htm&release=264.0.0&type=5)**  
    Typically, contract administrators, legal analysts, business analysts, or product managers create templates and clauses.
- **[Updating a Clause](https://help.salesforce.com/s/articleView?id=ind.v_contracts_updating_a_clause_370122.htm&release=264.0.0&type=5)**  
    To update a clause:
- **[Deleting a Clause](https://help.salesforce.com/s/articleView?id=ind.v_contracts_deleting_a_clause_370135.htm&release=264.0.0&type=5)**  
    To delete a clause:
- **[Using Tokens for Document Clauses in Microsoft Word Files](https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_tokens_for_document_clauses_in_microsoft_word_files_370149.htm&release=264.0.0&type=5)**  
    To use tokens for document clauses in Microsoft Word files, first define short names for the clauses, then insert the tokens in the files.