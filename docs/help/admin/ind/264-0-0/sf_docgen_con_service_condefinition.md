---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 411d0429f48f0f9259cbf1c3fb3b9e655648d24d0a568d1dfc6cb38eb013b062
title: Context Definition for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_con_service_condefinition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_condefinition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bd873c980c4f0d711e1834cc2fc1a34500ec285495dd49b07ba45d616a86b06
description: Define a reusable data structure for document templates by creating context definitions. These definitions organize Salesforce business data into nodes and attributes, capture relationships such as primary and related objects, and map the information into a structured JSON format. The mapped data provides token values used in document generation.
products:
  - Salesforce Document Generation
release: "264"
---
# Context Definition for Document Generation

Define a reusable data structure for document templates by creating context definitions. These definitions organize Salesforce business data into nodes and attributes, capture relationships such as primary and related objects, and map the information into a structured JSON format. The mapped data provides token values used in document generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

For example, to generate a contract document with line items, the context definition must include Contract as the primary node and ContractLine as a child node. Map these nodes to the corresponding Contract and SalesContractLine entities their attributes mapped accordingly. You can also map attributes from related entities, for instance, map the attribute Contract.AccountName to the field Contract.Account.Name, where Account is a reference field on the Contract object. Attributes such as Contract.StartDate, Account.Name, and Contact.Email are defined in the structure and later referenced as tokens in the template.

- **[Create a Context Definition for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_create_condefinition.htm&release=264.0.0&type=5)**  
    Map primary and related objects with their attributes. These mappings make Salesforce data available as tokens for document templates.