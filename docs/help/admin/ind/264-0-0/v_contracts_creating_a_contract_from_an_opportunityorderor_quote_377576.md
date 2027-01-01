---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8882497b1725f8eeb8dbc52f490597c86389d9100764e63eb4631bc5204b1727
title: Creating a Contract from an Opportunity, Order, or Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_creating_a_contract_from_an_opportunityorderor_quote_377576.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_contract_from_an_opportunityorderor_quote_377576.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f00f2f0abef673b332f441167bc093ef4bfd4ebf0ce9aa496b659768681c98e0
description: When you create a contract from an opportunity, order, or quote, Vlocity CLM automatically links the contract record to the parent object record from which it was created. For example, Vlocity CLM automatically links the contract record to the opportunity.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a Contract from an Opportunity, Order, or Quote

When you create a contract from an opportunity, order, or quote, Vlocity CLM automatically links the contract record to the parent object record from which it was created. For example, Vlocity CLM automatically links the contract record to the opportunity.

The Field Mapper maps data from the parent object and line items to the Contract object and Contract Line Item objects. For example, the Field Mapper maps the Opportunity object and Opportunity Products objects to the Contract and Contract Lines objects.

Field Mapper must include the following mappings:

- Opportunity to Contract, OpportunityLineItem to ContractLineItem
- Quote to Contract, QuoteLineItem to ContractLineItem
- Order to Contract, OrderItem to ContractLineItem

For more information, see [Map Fields for Vlocity CLM](https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_fields_in_field_mapper_for_vlocity_clm_368157.htm&release=264.0.0&type=5 "Vlocity CLM uses Field Mapper to create contracts. You can map fields from opportunities, orders, and quotes to fields in contracts. Field Mapper maps data to move it between custom objects and Vlocity Contract and Contract Line Item objects. Both the create contract and renew contract processes use field mappings.").

The order information moves with the contract. When an order is submitted and assets are created, Vlocity CLM updates the contract line Items with the appropriate asset references.

To create a contract from an opportunity, order, or quote:

1. On the opportunity, order, or quote record detail page, click **Create Contract**.
    
    ![Create Contract screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_contract_from_an.jpg)
2. On the **Contract Edit** page, edit or enter the following information:
    
    - **Contract Name** is a unique name for the contract.
    - **Account Name** is a lookup to the account with which the order is associated.
    - **Price Book** is the price book with which the order is associated.
    - **Frame** indicates whether this is a [frame contract](https://help.salesforce.com/s/articleView?id=ind.v_contracts_contracts_concepts_364852.htm&release=264.0.0&type=5 "Contracts formalize the terms and obligations of a business relationship; for example, the process and other terms and conditions under which a customer is buying products and services from a provider. Vlocity centralizes contract management in a single repository built on Salesforce, and enforces the life cycle of each individual contract and its associated documents.").
    - **Auto Renew** indicates whether the contract should be automatically renewed at the end of its term.
    - **Renewal Notification Object** indicates the type of record—opportunity, order, or quote—to create when the renewal notification period arrives. This record helps the sales team work on the renewal for a contract that is about to expire.
    - **Renewal Notification Period** indicates at what time before the expiration date a renewal notification should be created.
    - **Renewal Notification Term** specifies the unit of measure for the renewal term.
    - **Termination Reason** specifies the reason for which a contract may be terminated.
    - **Expiration Reason** specifies the reason for which a contract may expire.
    - **Status** is the contract status.
    - **Contract Start Date** is the date on which the contract begins.
    - **Contract Term (months)** is how long for which the contract is valid.
    - **Contract Type** is a reference to the Contract Type object. For more information, see [Contract Types](https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_types_370217.htm&release=264.0.0&type=5 "Contract Type is a custom object that specifies the type of the contract document. Using the Contract Type object, you can manage different types of contracts within one org. You can configure each contract type to provide access to the appropriate users, define stages and approvals for contracts, define clauses and templates specific to each contract type, and specify other parameters, such as DocuSign reminders. You can have different types of contracts with different state models, templates, clauses, DocuSign, such as nondisclosure agreements, sales contracts, and so on.")Contract Types.
    - **Opportunity** is a lookup to the opportunity with which the contract is associated.
    - **Order** is a lookup to the order with which the contract is associated.
    - **Quote** is a lookup to the quote with which the contract is associated.
    - **Original Contract** is a lookup to a previous contract from which this contract was derived.
    - The **Address Information** section contains the address associated with the account.
    - The **Description Information** section includes any additional information you want to provide.
    
    ![Contract Edit screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_contract_from_an_1.jpg)
3. Click **Save**.
    
    ![Contract detail screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_contract_from_an_2.jpg)