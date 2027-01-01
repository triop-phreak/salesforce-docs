---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2568d0c33763d73b7b5c6513e29f144a20039b07a8e570554f9581f871815d03
title: Contract Authoring Concepts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_contract_authoring_concepts_364887.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_authoring_concepts_364887.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60fa21ad3904a07b1be491728dff9493481e8dce2ad9d1057c5ba6867d562101
description: Using Vlocity CLM, contract authoring is a standardized and repeatable process. Contracts are based on document templates, which are based on clauses from the clause library. The clause library is a collection of pre-approved legal language and terms. Once created, a template can be used to build multiple contracts, ensuring that only legally approved terms appear in the contract. Vlocity CLM tracks any changes a user makes to a contract, indicating the individual’s name. Approvals are obtained before a contract is sent to a customer.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Contract Authoring Concepts

Using Vlocity CLM, contract authoring is a standardized and repeatable process. Contracts are based on document templates, which are based on clauses from the clause library. The clause library is a collection of pre-approved legal language and terms. Once created, a template can be used to build multiple contracts, ensuring that only legally approved terms appear in the contract. Vlocity CLM tracks any changes a user makes to a contract, indicating the individual’s name. Approvals are obtained before a contract is sent to a customer.

You can create reusable document templates in the Document Template Designer. Other users can create contracts based on these templates. Document templates consist of clauses, images, data, and signature information, as well as format and display information. When you generate contract documents from document templates, Vlocity CLM merges the contract document template with data from the contract and the appropriate clauses from the clause library.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

Do not confuse Vlocity Document Templates with Vlocity Templates. Vlocity Document Templates provide a basis for contracts and other documents you create in Vlocity. Vlocity Templates provide a basis for content in the Vlocity app, such as Cards, Console, and Omniscripts. For more information, see [Templates](https://help.salesforce.com/s/articleview?id=xcloud.os_customizing_omniscript_components_using_templates.htm&type=5).

Vlocity CLM is integrated with the sales process. You can create a contract from an opportunity, order, or quote and the information flows to the next stage of the sales process. You can also drive order and quote pricing based on frame contracts.