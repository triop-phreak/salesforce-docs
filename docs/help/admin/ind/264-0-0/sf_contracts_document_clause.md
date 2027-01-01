---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3892978872c05035001d4d544d4fbf1658dcfd30d3408a2b3a9785e3ab40e80
title: Document Clauses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_document_clause.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_clause.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 292b4b247f9488352890eede11bff13d528c3a091349c2e5b5316c24b4075678
description: A document clause defines the terms of the agreement between the parties, such as the goods or services to be delivered, payment terms, ownership rights, or applicable law. You can use a clause in a variety of documents, such as contracts, document templates, and disclosure responses. To facilitate creating clauses, the Clause Library provides predefined, reusable clauses.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Document Clauses

A document clause defines the terms of the agreement between the parties, such as the goods or services to be delivered, payment terms, ownership rights, or applicable law. You can use a clause in a variety of documents, such as contracts, document templates, and disclosure responses. To facilitate creating clauses, the Clause Library provides predefined, reusable clauses.

The primary clause is called the main clause. It defines the terms and conditions of the contract. For example, main clause outlines the conditions like account for delays or failures to execute.

For specific circumstances, you can use an alternate clause to change the language or options in the main clause. You can create multiple alternate variations of the main clause. For example, alternate clause 1 exempts from delays beyond reasonable control, and alternate clause 2 allows for termination or suspension in the event of specific delay.

- **[Document Clause Lifecycle](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_clause_lifecycle.htm&release=264.0.0&type=5)**  
    Each document clause lifecycle includes creation, activation, versioning, and archiving before deletion.
- **[Tokens for Document Clauses and Document Templates](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_clause_and_document_templates_tokens.htm&release=264.0.0&type=5)**  
    Placeholder and merge tokens mark values that change in clause content. Clause tokens link document templates to specific clause versions in the library.
- **[Limitations for Clause and Content Tokens](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_limitations_for_clause_and_content_tokens.htm&release=264.0.0&type=5)**  
    Review the limits for clause tokens in document templates and content tokens in document clauses before designing clauses or templates.
- **[Considerations for Tokens Across Contract Authoring and Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_considerations_tokens_contract_authoring_and_document_generation.htm&release=264.0.0&type=5)**  
    Review these considerations before you add content tokens to document clauses, place clause tokens in templates, or insert clauses during Microsoft 365 contract authoring.
- **[Create a Document Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_document_clause.htm&release=264.0.0&type=5)**  
    Add a document clause to a document clause set. The first clause that you create is the main clause.
- **[Create an Alternate Document Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_alternate_document_clause.htm&release=264.0.0&type=5)**  
    Alternate clause provide flexible for specific circumstances and can be used to replace a main clause or an another alternate clause. You can create multiple alternate clauses.
- **[Edit a Document Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_edit_document_clause.htm&release=264.0.0&type=5)**  
    You can update a main clause or alternate clause in Draft state.
- **[Delete a Document Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_delete_a_document_clause.htm&release=264.0.0&type=5)**  
    You can delete a clause that is in Draft state. Ensure all the alternate clauses are deleted before deleting the last main clause version.
- **[Create a Version of a Document Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_document_clause_version.htm&release=264.0.0&type=5)**  
    You can have multiple versions of a document clause to track changes over time. A draft version is created each time a change is made to an active clause . When you activate the draft version, the previous version is archived, and the changes made in the new version apply only to new contracts.
- **[Submit a Clause for Review](https://help.salesforce.com/s/articleView?id=ind.submit_a_clause_for_review.htm&release=264.0.0&type=5)**  
    Mark content within a contract as a clause and submit it for review from the Microsoft 365 editor, the contract record page, or the extraction results page. After approval, the clause is added to the clause library for reuse.
- **[Add a Reviewed Clause to Clause Library](https://help.salesforce.com/s/articleView?id=ind.add_a_reviewed_clause_to_clause_library.htm&release=264.0.0&type=5)**  
    Review clause requests submitted by contract authors or template designers from the Clause Review Requests dashboard. Add suitable clauses to the clause library, modify clause set or clause names as needed, or delete requests that don't meet criteria.