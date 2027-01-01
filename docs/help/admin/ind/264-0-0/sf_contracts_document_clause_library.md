---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 346e3ee1343a17c97da5c0b1a599c20063807260891bb49e6935d49b96c04603
title: Document Clause Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_document_clause_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_clause_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1742ec768a65cc0aa12ef64f924a4d2aed2f714890aad2097e799a62922dcfe0
description: The Document Clause Library is a central repository of preapproved and prebuilt standardized template clauses that you can use to build contracts and other legal documents. Having all legal language in a single repository expedites document creation and enables the sales team to send out contracts without contacting the legal team for every deal.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Document Clause Library

The Document Clause Library is a central repository of preapproved and prebuilt standardized template clauses that you can use to build contracts and other legal documents. Having all legal language in a single repository expedites document creation and enables the sales team to send out contracts without contacting the legal team for every deal.

You can create variations of clauses, categorize them by business unit or product, and manage draft, in approval, active, and archived versions. In document templates, you can reference a clause token which includes both merge and placeholder tokens that get resolved during document generation, either the latest active version or a specific version.

- **[Document Clauses](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_clause.htm&release=264.0.0&type=5)**  
    A document clause defines the terms of the agreement between the parties, such as the goods or services to be delivered, payment terms, ownership rights, or applicable law. You can use a clause in a variety of documents, such as contracts, document templates, and disclosure responses. To facilitate creating clauses, the Clause Library provides predefined, reusable clauses.
- **[Document Clause Sets](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_clause_sets.htm&release=264.0.0&type=5)**  
    A document clause set groups and organizes related clauses based on their variations and versions. It enables the use of standardized language in documents, ensuring consistency and accuracy.
- **[Configure Clause Category](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_clause_category.htm&release=264.0.0&type=5)**  
    When creating a clause set, to categorize your clauses, select the category for the clause set. In Setup, the system admin defines the clause categories for clauses.
- **[Clause Approval Workflow](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_clause_approval_workflow.htm&release=264.0.0&type=5)**  
    Set up a clause approval workflow to send your draft clause for approval to your internal stakeholders, such as managers, and the legal team. The Submit for Approval action triggers the approval workflow. Salesforce verifies the list of approvers and automatically initiates the approval request notification via email, based on configuration.
- **[Create a Custom Report Type and Clause History Report](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_custom_report_type_and_build_a_report_for_clause_history.htm&release=264.0.0&type=5)**  
    Create a custom report type with the Document Authored Content object to run reports on clause metadata. Add fields from contracts, clauses, and clause sets to customize the report layout, then build a report for detailed clause analysis.