---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daff328e414a23f20b98bdaf7d6a4e92d869b27dd725367c2c1aa4688d275930
title: Document Template Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_document_template_designer_380167.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_document_template_designer_380167.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f0598cd778d6a67edd9bbc0cc39a537e074765a2e038136c04f220ee289373d
description: The Document Template Designer enables you to assemble the template and define the relationship between clauses and sections and the document template. You design templates in the HTML-based Document Template Designer.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Document Template Designer

The Document Template Designer enables you to assemble the template and define the relationship between clauses and sections and the document template. You design templates in the HTML-based Document Template Designer.

Because the Document Template Designer provides a rich-text editor, there is no need for programming or coding. However, if you do have business needs that are outside what Vlocity CLM delivers, you can code custom contract sections using Apex classes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

For Web templates, Vlocity does not recommend directly modifying HTML or CSS source code of the template sections. That may cause inaccuracies in the output Word and PDF documents that are generated from the template.

You can create a document template using the following procedures:

- Create a template without any existing material; that is, create a template from scratch.
- Clone an existing template.
- Import a JSON export.

You can use the Document Template Designer to create document templates for other objects as well. For example, you could create a Quote template.

![An example Telecom Service Agreement showing the options of different sections on the right and the beginning of the document on the left. The document shows the Vlocity logo.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner.jpg)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

In contracts, tables must have borders. You cannot use tables to mimic a document with columns.

- **[Microsoft Word and Microsoft PowerPoint Document Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_microsoft_word_and_microsoft_powerpoint_document_templates_380187.htm&release=264.0.0&type=5)**  
    You can create Microsoft Word or Microsoft PowerPoint documents that contain formatted text, including tables, paragraphs, columns, and images.
- **[Vlocity Web Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_vlocity_web_templates_382102.htm&release=264.0.0&type=5)**  
    When you create a document template in the Template Designer, the template is stored in Salesforce tables in HTML format. You can map tokens, or variables, in the document template to data from a Salesforce object or a JSON data structure. This data is merged into the document when the document is generated.
- **[Comparing Vlocity Web Templates and Microsoft Word and Microsoft PowerPoint Document Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_comparing_vlocity_web_templates_and_microsoft_word_and_microsoft_powerpointdocument_templates_383253.htm&release=264.0.0&type=5)**  
    Compare Vlocity Web Templates and Microsoft Word and Microsoft PowerPoint document templates.
- **[Document Template Basics](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_document_template_basics_383325.htm&release=264.0.0&type=5)**  
    In this section, you will see how to create, clone, map, update, activate document templates.