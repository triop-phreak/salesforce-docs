---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72e0d4ef10c52b736104edf9373f5c6ab3f38c86916a170067bb6fe80381c8c5
title: Document Clause Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_document_clause_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_clause_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75b2b13dda9c09110e960e0a6d2b3e26ec07d590e47c5b53a978edd9bc8cefb6
description: Each document clause lifecycle includes creation, activation, versioning, and archiving before deletion.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Document Clause Lifecycle

Each document clause lifecycle includes creation, activation, versioning, and archiving before deletion.

Before you create a main clause, you need to create a clause category. Once you have created a clause category, you [create a document clause set](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_clause_sets.htm&release=264.0.0&type=5 "A document clause set groups and organizes related clauses based on their variations and versions. It enables the use of standardized language in documents, ensuring consistency and accuracy.").

![Different stages of document clause.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_clause_lifecycle.png)

1. The main clause is in the Draft stage during authoring. Once the clause is in draft state, it can be activated, updating its status to Active. Alternatively, it can be deleted which terminates its lifecycle.
2. If the approval process is configured, the clause is submitted for approval and the status changes to In Approval. If the clause is rejected, its status updates to Draft to re-draft the clause. If the clause is approved, it is marked as Active.
3. If the active contract is used in any document templates or contracts, a new clause version is created in the draft state and it follows the lifecycle as mentioned in above steps. The previous clause version becomes Archive once the new version’s status is updated to Active.
4. If an active clause is not referenced in any document templates or contracts, its status is updated to Draft and then delete the clause. Ensure all alternate clauses are deleted before deleting the last main clause version.
5. A clause in the archive state can be deleted if not referenced in any document templates or contracts. A new version of the last archive clause is created in the Draft state.

## See Also

[Clause Approval Workflow](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_clause_approval_workflow.htm&release=264.0.0&type=5 "Set up a clause approval workflow to send your draft clause for approval to your internal stakeholders, such as managers, and the legal team. The Submit for Approval action triggers the approval workflow. Salesforce verifies the list of approvers and automatically initiates the approval request notification via email, based on configuration.")