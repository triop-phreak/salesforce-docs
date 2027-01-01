---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36a758dbaf0bdcbb841a765725b3d4930eeee68a3387036b7301073eab09120e
title: Contract Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_contract_objects_367956.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_objects_367956.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01ca0db7df6e4d66d109b1819c32b0e7529b889844cf30e469fac2e50d37db87
description: Vlocity CLM is native and additive to Salesforce. Vlocity CLM uses the standard Contract objectContractLineItem__c and extends it to integrate with the Opportunity, Order, Quote, Product, and Account objects.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Contract Objects

Vlocity CLM is native and additive to Salesforce. Vlocity CLM uses the standard Contract object`ContractLineItem__c` and extends it to integrate with the Opportunity, Order, Quote, Product, and Account objects.

Vlocity CLM uses the standard Contract object and three additional custom objects:

- Contract Document, which is a version of the contract document itself, and contains its file attachments
- Contract Line Item, the products and services covered by the contract
- Contract Document Envelope, a collection of what has been sent and to whom it was sent

The Contract Detail Record page includes the following information:

1. Account
2. Renewal information
3. Status
4. Duration (Term)
5. Originating object

**Contract Detail Record Page**

The image shows the record page details such as: Account, Renewal Information, Status, Duration (Term) and Originating object.

![The Contract Detail Record Page shows the Account Name, renewal information, Status, Contract Term (months), and related Opportunity, Order, and Quote objects.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/contract_objects.jpg)

When you create a new contract, Vlocity CLM creates a contract record and populates the contract line items, if any. Upon creation, the Contract object can be empty or Vlocity CLM can generate the first version of the contract document. The contract document record represents a version of the online contract document, and is also a container for file attachments.

A contract document version consists of the following:

- The main contract document in HTML format, which was generated from a document template
- Files attached to the version, such as Microsoft Word or PDF contracts, as well as other files, such as rate sheets

**Contract Documents Visualforce Page**

![The Contract Documents visualforce page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/contract_objects_1.jpg)

Vlocity CLM also creates a Contract Document record that represents the first version of the contract. The Contract Document object is the object that stores versions of the contract document generated from a document template. You can attach document templates and documents to contract documents.

**Contract Line Items Related List**

![The Contract Line Items Related List has Name, Product, Quantity, One Time Charge, One Time Total, Recurring Charge, and Recurring Total columns.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/contract_objects_2.jpg)

A contract is created for an account. The Contract object appears on the Account object record detail page as a Related List. Field Mapper copies the account ID to the Contract object.

**Contracts Related List on the Accounts Record Detail Page**

![The Contracts Related List on the Accounts Record Detail Page has Contract Number, Contract Name, Contract Start Date, Contract End Date, and Status columns.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/contract_objects_3.jpg)

- **[Vlocity CLM Interface Implementations](https://help.salesforce.com/s/articleView?id=ind.v_contracts_vlocity_clm_interface_implementations_368010.htm&release=264.0.0&type=5)**  
    The core of the Vlocity open architecture is the interface and implementation paradigm. An interface is a call out to business logic. The implementation is that business logic. Vlocity CLM uses several interfaces and implementations. Using the interfaces and implementations paradigm, you can change Vlocity CLM business logic. For example, you can control the default document template for any contract type, specify which lines from the parent object appear in the contract, and so on.
- **[Map Fields In Field Mapper for Vlocity CLM](https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_fields_in_field_mapper_for_vlocity_clm_368157.htm&release=264.0.0&type=5)**  
    Vlocity CLM uses Field Mapper to create contracts. You can map fields from opportunities, orders, and quotes to fields in contracts. Field Mapper maps data to move it between custom objects and Vlocity Contract and Contract Line Item objects. Both the create contract and renew contract processes use field mappings.
- **[Creating Contract and Contract Line Items Based on Custom Objects](https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_contract_and_contract_line_items_based_on_custom_objects_368206.htm&release=264.0.0&type=5)**  
    You can map custom objects to Contract objects. In this example, Custom\_Object1\_\_c is the parent object, which maps to Contract, and Custom\_Object2\_\_c is the child object, which maps to ContractLineItem.