---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 471016700d92550604b92595d4fa68c4b2f740c3b91e4b669855245397a0fa26
title: Configuring Contract Document Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_configuring_contract_document_settings_382917.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_configuring_contract_document_settings_382917.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca115743a3972cf8d4726381ba054bb3f521208ffd9ae482872d55d8b284b254
description: Contract settings such as signature required, restrictions on editing ,and auto-numbering can be configured at the document template level or the template section level.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Configuring Contract Document Settings

Contract settings such as signature required, restrictions on editing ,and auto-numbering can be configured at the document template level or the template section level.

You configure some contract settings at the document template level:

- The **Signature Required** setting requires that the signature process must be complete before the contract’s parent opportunity or quote can be moved to quote or order.
- The **Track Redlines** setting enables track changes when someone customizes a contract created from the template.
    
    Attention
    
    CLM supports this feature only internally at your company. It isn't supported for you to use externally with your customers.

You configure some contract settings at the template section level:

- The **Restricted** setting indicates that users cannot edit this section in the generated contract document, unless that user has full document access privileges.
- The **Start on New Page** setting indicates that the section will start on a new page in the generated Microsoft Word contract document. This setting applies only to the Microsoft Word format.
- The **Display Section Name** setting displays the current section name in the contract document.
- The **Auto Number** setting automatically numbers the section.
- The **Reset Auto Number** setting restarts the automatic numbered at one.

To configure contract document settings, use the [Document Template Designer](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_document_template_designer_380167.htm&release=264.0.0&type=5 "The Document Template Designer enables you to assemble the template and define the relationship between clauses and sections and the document template. You design templates in the HTML-based Document Template Designer.").

![An example Telecom Service Agreement showing the options of different sections on the right and the beginning of the document on the left. The document shows the Vlocity logo.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner.jpg)