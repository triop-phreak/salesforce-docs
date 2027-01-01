---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 186a040fe75fe0f806057898d16a5132355580095e7ac74626e355715413f08d
title: Create a Document Template by Using Clauses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_a_new_document_template_with_clauses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_new_document_template_with_clauses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1b1f2fb2b46dab5bbf0072a5ff222696ea416d1b083351d82b1abae0e660e5c
description: From the clause library, add preapproved clauses to the document template.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Document Template by Using Clauses

From the clause library, add preapproved clauses to the document template.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

1. Initiate the creation of a document template. See [Create Templates by Using Microsoft 365 Word in Document Template Designer](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_template_using_microsoft_365_word.htm&release=264.0.0&type=5 "Document template designers can use the rich capabilities of the Microsoft 365 to create document templates.").
    
    The document opens in a new tab in the Microsoft 365 editor.
2. On the home tab, click the **Salesforce Contracts for Word** add-in.
    
    To insert a clause, from Insert New, select **Clause**.
    
    ![Blank document template with Salesforce Contracts for Word Add-in and Insert New dropdown.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_template_insert_clause.png)
3. Select a filter to search in the clause library from these options: All, Document Clauses, or Document Clause Sets.
    
    You can also search with clause category. Enter the text in the search filter to narrow down the results. See [Search for Standard Clauses in Clause Library](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_search_standard_clauses.htm&release=264.0.0&type=5 "The Salesforce Contracts for Word add-in enables you to search for clauses and clause sets in Clause Library while editing contract documents in the Microsoft 365. The search results show only the active clauses or clause sets based on the search query.").
4. To insert a clause into the document, select the clause, and then click **Insert Clause**.
    
    ![Insert Clause button to insert the clause in the document template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_insertclauses.png)The add-in panel shows the added clause. You can also select the clause in the add-in panel to locate the content in the document. Alternatively, you can link to a clause instead of inserting a static copy. Copy a clause token, such as {{CL\_ClauseSetName\_ClauseName\_en\_US}}, directly into the document from the Latest Clause Template Identifier or Clause Template Version Identifier field on your clause record. See [Tokens for Document Clauses and Document Templates](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_clause_and_document_templates_tokens.htm&release=264.0.0&type=5 "Placeholder and merge tokens mark values that change in clause content. Clause tokens link document templates to specific clause versions in the library.").
5. After adding the clauses and document content, save your changes.
    
    ![Save template to the template designer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_savetemplatedocu.png)
    
    This uploads the document to the template designer.