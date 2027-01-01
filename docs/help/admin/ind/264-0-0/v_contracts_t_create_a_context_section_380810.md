---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c99edc427bc3087d29db3dc34380a73ab1048ca1b30d9791bb3bfa244a5822b0
title: Create a Context Section
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_create_a_context_section_380810.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_create_a_context_section_380810.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20c3a18de2e9b130ff799fe3a935c8a6a87837f87c2c0882025beafabccf5ba6
description: Use context sections to mark and track changes to text areas in a Microsoft Word document. By setting up these context sections, you can see when reviewers make changes in later versions of the document.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create a Context Section

Use context sections to mark and track changes to text areas in a Microsoft Word document. By setting up these context sections, you can see when reviewers make changes in later versions of the document.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for ​Salesforce Industries Communications, Media, and Energy Fall '20 users only.

Attention

Before you add context sections, turn off Microsoft Word automatic spell checking feature. Otherwise, you receive errors when you create the template.

1. Review [Context Section Considerations](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_context_section_considerations_380853.htm&release=264.0.0&type=5 "These guidelines for reconciling documents based on Microsoft Word DOCX templates can help you avoid errors when you create templates with context sections.") before you start.
2. Open your Microsoft Word document.
3. Decide where you want your context section to start, and add a starting token using the following format:
    
    ```
    {{CS: <context section name> }}
    ```
    
    **Example of a Starting Token for Description of Statement of Work**
    
    {{CS: STATEMENT OF WORK}}
4. Decide where your context section ends, and add an ending token using the following format:
    
    ```
    {{*CS: <context section name>> }}
    ```
    
    **Example of an Ending Token for Statement of Work**
    
    {{\*CS: STATEMENT OF WORK}}
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note Nested sections are not supported in .DOCX template, whether it is context, clause or a combination.

You can see the context and clause sections being tracked after you upload the Microsoft Word document for use as a Microsoft Word DOCX template.

Open a contract with sections, and scroll down to the **Document Template Sections** area.

![Document Template screen showing Document Template Sections that have the type of Context.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/contextclausedocumenttemplatesections2.png)