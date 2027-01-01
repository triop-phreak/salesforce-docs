---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1581c639fb2162e32f72db07c874d39caecf6aaedaf4a6cf18f3dd0f7d552e0
title: Create Templates by Using Microsoft 365 Word in Document Template Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_template_using_microsoft_365_word.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_template_using_microsoft_365_word.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88c5b40cbe969785b3a8e11ad6e5ecec1b2d39698ba41984ad9ebfd0ad98edc0
description: Document template designers can use the rich capabilities of the Microsoft 365 to create document templates.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create Templates by Using Microsoft 365 Word in Document Template Designer

Document template designers can use the rich capabilities of the Microsoft 365 to create document templates.

Use Microsoft 365 Word to create documents online that contain formatted text, including tables of contents, tables, paragraphs, columns, and images.

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To add the add-in to your Microsoft 365 Word: | Microsoft365WordUser |

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

1. From the App Launcher, find and select **Document Template Designer**.
2. Click **New**.
3. Enter a name for the template.
4. From Template Type, select **Microsoft 365 Word**.
5. To determine how the template's tokens are populated, select a **Token Mapping Method**.
    
    - OmniDataTransform: Enter a Mapping Data Mapper Bundle name to transform data and a Data Extract Data Mapper Bundle Name to retrieve Salesforce data. See [Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_dataraptors_45587.htm&type=5&language=en_US).
    - Custom Class: Enter a Custom Class name. See [Using a Custom Class in a Generation Document Template for Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_using_a_custom_class_in_a_foundation_document_template_393121.htm&language=en_US).
6. Select the usage type.
7. Select the document generation mechanism.
    
    See [Client-Side and Server-Side Document Generation Compared](https://help.salesforce.com/s/articleView?id=ind.doc_gen_client_side_server_side_docgen_compared_392343.htm&language=en_US).
8. Save the template details.
9. To create the document template by using the editor, click **Open in Microsoft 365**.
10. Update the blank document, and save your changes.
    
    This uploads the document to the template designer. See [Create a Document Template by Using Clauses](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_new_document_template_with_clauses.htm&release=264.0.0&type=5 "From the clause library, add preapproved clauses to the document template.") .

- **[Create a Document Template by Using Clauses](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_new_document_template_with_clauses.htm&release=264.0.0&type=5)**  
    From the clause library, add preapproved clauses to the document template.
- **[Modify the Clauses in Document Templates](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_update_document_template_with_clauses.htm&release=264.0.0&type=5)**  
    Modify document templates by adding, removing, and updating clauses.