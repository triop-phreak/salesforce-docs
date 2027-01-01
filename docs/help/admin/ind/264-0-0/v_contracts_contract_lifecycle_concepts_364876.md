---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdaf4da3dee7722ce580012a1e6f99c6d8f81c20c82cc54afa73a9d7790de50d
title: Contract Lifecycle Concepts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_contract_lifecycle_concepts_364876.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_lifecycle_concepts_364876.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41ccf30f670d8e4fc3c4acf09cffee0ad7ae49b27f8cb49e3e1ae0f81905e06c
description: Each contract has a life cycle to progress through. For example, a contract could start in Draft status, where the contract author drafts the contract. Salesforce CLM generates a contract document. The contract requires internal approvals, so the status changes to In Approval. Then, the contract is negotiated, so the status becomes In Negotiation. When the contract is signed, the status becomes Signed. After the customer signs the contract, there may be a need for additional internal approvals. Finally, Salesforce CLM activates the contract and places in the Active status.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Contract Lifecycle Concepts

Each contract has a life cycle to progress through. For example, a contract could start in Draft status, where the contract author drafts the contract. Salesforce CLM generates a contract document. The contract requires internal approvals, so the status changes to In Approval. Then, the contract is negotiated, so the status becomes In Negotiation. When the contract is signed, the status becomes Signed. After the customer signs the contract, there may be a need for additional internal approvals. Finally, Salesforce CLM activates the contract and places in the Active status.

The contract life cycle is managed entirely within CLM. At each stage of the contract life cycle, different users can perform different actions on the contract or its documents. Specific users have permissions to perform specific actions. For example, a salesperson can send a contract for review, but cannot modify the contract once it has been generated.

You can configure CLM to meet the specific life cycle requirements for your contracts. You can define unique life cycles for each specific contract type. Using Vlocity Actions, you define contract states, state transitions, and allowable actions corresponding to each state. Vlocity Actions are action buttons that are linked to Visualforce pages, Omniscripts, Apex classes, and so on.

The contract life cycle also drives document operations, such as who can do what to a contract document and when they can do it.

You can generate Microsoft Word and PDF documents, but the online, HTML-based version within CLM is the single source.

You can send contracts for internal approvals before you send them to the customer during the negotiation stage. You can track the contract process from authoring to negotiation, execution, renewal, and termination. Using the Contract State Model, only the appropriate actions by the appropriate people can occur.

You can use Omniscripts to create guided contract processes for any business situation. Salesforce provides industry reference processes for renewal, termination, and amendment. You can adapt and extend these processes.

The Document Management Visualforce page provides security, preventing users from modifying or deleting documents.