---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c75ef935b110b6bfa3bfd54b55633a1afd76b9c0b72496d52faa4dc15c8cddb
title: Contract Lifecycle Management Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_contract_lifecycle_management_overview_364784.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_lifecycle_management_overview_364784.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ebff22687ec1116a954f50ef7215d9db8e564a4f8295a4f389dba871c81824a
description: Using Vlocity Contract Lifecycle Management (CLM), you can create and maintain the entire life cycle of contracts associated with opportunities, orders, quotes or other Salesforce custom objects. Vlocity CLM integrates contract creation with the sales process, which means contracts are carried forward through the different stages of a sale from opportunity to quote to order. You can also create standalone contracts that are not part of any sales process. For example, you can create non-transactional contracts such as NDAs or partner agreements.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Contract Lifecycle Management Overview

Using Vlocity Contract Lifecycle Management (CLM), you can create and maintain the entire life cycle of contracts associated with opportunities, orders, quotes or other Salesforce custom objects. Vlocity CLM integrates contract creation with the sales process, which means contracts are carried forward through the different stages of a sale from opportunity to quote to order. You can also create standalone contracts that are not part of any sales process. For example, you can create non-transactional contracts such as NDAs or partner agreements.

## Vlocity CLM Features

You can:

- Manage the complete life cycle of multiple contract types.
- Maintain a library of reusable clauses and contract document templates.
- Restrict clause and document template usage to specific contract types.
- Write conditions on contract document sections, such as clauses or embedded template sections (in Web templates), which gives you control over the sections to display in the generated document. Those conditions can include product lists or other conditions, such as customer location, billing accounts and so on.
- Generate contract documents during the order capture process based on products and services selected.
- Configure the different states for contracts using the Vlocity State Model. And, using Vlocity Actions, you create actions, create conditions, and set permissions.
- Populate terms and conditions automatically and dynamically.
- Generate and store contracts in the appropriate formats for reading and review.
- Define routing and escalation paths for contract approvals.
- Customize and edit contracts, and compare and reconcile them with other versions.
- Integrate with DocuSign to manage reminders and eSignatures.
- Automatically renew contracts while creating opportunities, sending notifications, and managing the appropriate activities.
- Track general contract terms and pricing terms such as discounts through the contract lifecycle.
- Take advantage of built-in version control and change management.

## Using CLM as a Document Generator

You can use features of CLM for generic document generation. For example, you can generate dynamic documents for other purposes, such as proposals, order documents, and so on that are not based on the Contract object. These documents are typically generated as part of an Omniscript flow.

Before you implement document generation with Vlocity CLM, review the following details:

## Benefits

With document generation features of CLM, you can:

- Use a 100% SFDC native, dynamic document generator.
- Merge data from any JSON data structure, including data you capture in Omniscripts or data queried from external systems.
- Create documents as part of a UI flow. This requires a user browser session.
- Launch document generation from a Salesforce object page or an Omniscript.

## Limitations

The limitations of document generation features in CLM when generating documents from contract objects are:

- Not a server-based, full-featured document generator, which is needed for batch generation of invoices, monthly statements, and so on.
- Cannot be invoked as a service from server-side code (the document generation process runs inside your Web browser).
- Cannot be run in OmniOut.
- Cannot dynamically render images, hyperlinks, or charts.
- Does not support Microsoft Excel templates and outputs.

- **[CLM Concepts](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_concepts_364849.htm&release=264.0.0&type=5)**  
    This section provides an overview on contracts, contract lifecycle, contract authoring, frame agreements.
- **[Contract Lifecycle Management System Administration](https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_lifecycle_management_system_administration_365031.htm&release=264.0.0&type=5)**  
    These topics are primarily for contract administrators, product administrators, and others who are setting up Vlocity CLM for an org.
- **[Contract State Model and the Contract Workflow](https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_state_model_and_the_contract_workflow_376531.htm&release=264.0.0&type=5)**  
    The Contract State Model determines the contract life cycle. The Contract State Model controls which actions are available and to whom.
- **[Using Contract Lifecycle Management](https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_contract_lifecycle_management_376999.htm&release=264.0.0&type=5)**  
    Typically, a business administrator creates contract document templates and clauses. Other users can create and edit actual contract documents. Typically, you create contracts from Opportunities, Orders, or Quotes as a part of the CPQ flow.
- **[Contract Creation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_creation_377364.htm&release=264.0.0&type=5)**  
    Vlocity supports contracts on opportunities, orders, and quotes. If the contract was created from an opportunity, when the opportunity becomes a quote, Vlocity CLM copies the contract reference from the opportunity to the quote.
- **[Large Quotes to Contracts Overview](https://help.salesforce.com/s/articleView?id=ind.v_contracts_large_quotes_to_contracts_overview_378365.htm&release=264.0.0&type=5)**  
    When you have large quotes with several lines or a large quote with several child quotes, you can asynchronously create contracts for those quotes.
- **[Customizing a Contract Document](https://help.salesforce.com/s/articleView?id=ind.v_contracts_customizing_a_contract_document_379140.htm&release=264.0.0&type=5)**  
    Customize a contract by changing the contract document. You can start a contract with a document template, but you usually need to edit, or customize, the specific contract. You check out a contract to customize it, ensuring that versions are managed properly. When you check out a contract document, sections that appear in gray are restricted. You cannot change them. When you are finished customizing a contract document, you save it and check it in.
- **[Contract Document Management](https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_document_management_379223.htm&release=264.0.0&type=5)**  
    Contracts require negotiation. Changes in a contract may require that it be sent for approvals and signatures. The administrator can configure which types of changes require approval. For example, if a change to the contract affects pricing, approvals or signatures are required. However, if a change does not affect pricing, such as a typo or name misspelling, approvals or signatures are not required.
- **[Generating a Contract Document](https://help.salesforce.com/s/articleView?id=ind.v_contracts_generating_a_contract_document_379597.htm&release=264.0.0&type=5)**  
    Vlocity CLM generates a contract document from a document template associated with the contract. Vlocity CLM stores the contract document in HTML format, but you can create Microsoft Word or PDF contract documents.
- **[VCLM and DocGen Troubleshooting Reference](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_troubleshooting_guide_379818.htm&release=264.0.0&type=5)**  
    Tips for troubleshooting user access and permissions.