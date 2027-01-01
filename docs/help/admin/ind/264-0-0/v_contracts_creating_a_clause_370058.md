---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edde2ed83c78e36e7bf75e26f56914b9845c1d7c60ce7f53c683775af839df50
title: Creating a Clause
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_creating_a_clause_370058.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_clause_370058.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9d8154d2cb58ac0e33b2ab8cfac97c3f38ac7f28606738ed6eae55a81e30cd7
description: Typically, contract administrators, legal analysts, business analysts, or product managers create templates and clauses.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a Clause

Typically, contract administrators, legal analysts, business analysts, or product managers create templates and clauses.

You can create clauses, control how clauses are used, and indicate whether the clause is required or optional.

When you create a clause, you provide the following information:

- Name
- Text
- Language
- Category
- Restricted

For organization purposes, you can assign categories to clauses.

To create a clause:

1. Using the App Launcher, open the Vlocity Document Clauses app.
2. Click **New**.
3. Enter a name for the clause.
4. To restrict the clause, select **Restricted**.
    
    Restricted clauses cannot be edited unless the user profile has the appropriate access.
5. Select a clause category.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    Clause categories are picklist options. To set the clause category options, go to the Document Clause object and edit the **Category** custom field.
6. Select a clause language.
7. Enter the content for the clause.
    
    To include a variable, or token, enter it in the following format:
    
    %%variable%%
    
    For example, **%%AccountName%%**.
    
    You map variables to Salesforce object fields or JSON data when you include the clause in a contract document template section. For more information, see [Mapping Tokens in a Section](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_mapping_tokens_in_a_section_383691.htm&release=264.0.0&type=5 "Tokens, also known as variables, contain are placeholders for information from Salesforce fields or an input JSON source data structure. For example, you can insert a contact token that retrieves data from the Contract Name field or from a Omnistudio Data Mapper. Vlocity CLM generates the contract document by merging mapped contract data into the template, replacing tokens, and applying conditional logic to each contract section in the template.").
8. To allow a clause in all Contract Types, in the **Restrict Clause to Contract Types** area, select **All Contract Types**.
9. To restrict a clause to specific Contract Types, follow these steps:
    1. Clear the **All Contract Types** check box.
    2. Click **Specify Contract Types**.
    3. Search for the appropriate contract type.
10. Click **Save**.