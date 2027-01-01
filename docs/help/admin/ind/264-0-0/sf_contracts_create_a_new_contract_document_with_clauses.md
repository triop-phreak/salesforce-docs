---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b30d561c2f4457334f150f5ee4eaa176e57b97277fb1b3fa8d8784dfe34aae1a
title: Create a Contract Document by Using Clauses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_a_new_contract_document_with_clauses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_new_contract_document_with_clauses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0de9cd94281745acfb4f3f4de5383bef9fa0dde9e7c14596819502384539bc09
description: You can add pre-approved clauses to the contract document from the clause library.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Contract Document by Using Clauses

You can add pre-approved clauses to the contract document from the clause library.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

1. Initiate the creation of a contract document from an order, opportunity, or quote or from a standard or custom object.
    
    See [Create a Contract from an Opportunity, Order, or Quote](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_contract_from_an_opportunity_order_or_quote.htm&release=264.0.0&type=5 "Using the Create Contract action button, you can create a contract directly from any object. The data from the object is copied to the contract object based on the defined field mappings. The field mappings can include both parent-to-parent mappings and child-to-child mappings.") or [Create a Contract from a Standard or Custom Object](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_contract_from_a_standard_or_custom_object.htm&release=264.0.0&type=5 "You can directly generate contracts from a standard or custom object using the Create Contract action button.").
    
    To generate the contract document, select **Create Contract in Microsoft 365**.
    
    ![Generate document options from contract page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_generateoptions1_1.png)The contract document version 1 opens on a new tab in the Microsoft 365 editor.
2. Click the **Salesforce Contracts for Word** add-in on the Home tab.
    
    To insert a clause, from Insert New, select **Clause**.
    
    ![Blank document template with Salesforce Contracts for Word add-in and Insert New dropdown.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_template_insert_clause.png)
3. Select a filter to search in the clause library from these options: All, Document Clauses, and Document Clause Sets. Enter the text in the search filter to narrow down the results.
    
    See [Search for Standard Clauses in Clause Library](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_search_standard_clauses.htm&release=264.0.0&type=5 "The Salesforce Contracts for Word add-in enables you to search for clauses and clause sets in Clause Library while editing contract documents in the Microsoft 365. The search results show only the active clauses or clause sets based on the search query.").
4. To insert a clause into the document, select the clause, and then click **Insert Clause**.
    
    ![Insert Clause button to insert the clause in the document template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_insertclauseaddin1.png)
    
    The add-in panel shows the added clause. You can select the clause in the add-in panel to locate the content in the document.
5. After adding the clauses and document content, click **Check In**.
    
    To view the updated clauses, click **Refresh**.
    
    ![Check in contract document into Salesforce.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_checkin_clause.png)
    
    This creates a new version of the contract document and the document is checked into Salesforce.
6. To preview the contract document version, refresh the contract page in Salesforce.