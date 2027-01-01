---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32cd280f85109667123d3988104c722e8701e5998a04c4721cc3c9171bbcb84b
title: Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_salesforce_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c8b7c2ea439c2cd18fdda4227787a3d783665886340ccda5d7ac568267af23b
description: Improve contract governance by bringing existing business guidelines and rules into Salesforce Contracts with document playbooks. Run a risk analysis to identify deviations from your guidelines in redlined contracts. Simplify contract operations by reducing runtime user permission requirements and track recipient signing progress for document envelopes. Add clauses from your clause library to quotes as Quote Special Terms.
products:
  - Cross Cloud
release: "264"
---
# Salesforce Contracts

Improve contract governance by bringing existing business guidelines and rules into Salesforce Contracts with document playbooks. Run a risk analysis to identify deviations from your guidelines in redlined contracts. Simplify contract operations by reducing runtime user permission requirements and track recipient signing progress for document envelopes. Add clauses from your clause library to quotes as Quote Special Terms.

- **[Apply Contract Governance Policies Consistently with Document Playbooks](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_document_playbooks.htm&release=264.0.0&type=5)**  
    Put your standard contract governance policies to work without starting from scratch. Upload your existing rule definitions in PDF, DOCX, or XLSX format, and Salesforce Contracts stores each file as a versioned document playbook. Manage the playbook lifecycle by creating, activating, archiving, and deleting versions as your policies evolve. Customize contract governance to your business by designing unique playbooks for each contract record type.
- **[Reduce Contract Risks by Analyzing Every Redline with AI](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_risk_analysis.htm&release=264.0.0&type=5)**  
    Identify and classify risks in redlined contracts by comparing changes against your document playbook directly from the Microsoft 365 Word add-in. Review modified clauses, detect deviations from your company standards, see clause-level risk findings with an overall risk rating (critical, high, medium, or low), and get recommended mitigation suggestions. Rerun the risk analysis after each round of edits to see how the contract changes affect the overall risk rating.
- **[Protect Sensitive Setup Data by Removing Elevated Permissions from Runtime Users](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_eliminate_privileges_runtime_users.htm&release=264.0.0&type=5)**  
    Your runtime users can now perform contract lifecycle operations without the View Setup and Configuration permission. Previously, they needed this elevated permission to access org-level setup data for contract lifecycle tasks, such as creating and editing documents in the Microsoft 365 Word add-in, creating contracts from quotes, and managing electronic signatures. The user experience remains unchanged while sensitive setup configuration data stays protected.
- **[Track Recipient Signing Progress for Document Envelopes](https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_contracts_track_recipient_signing_progress.htm&release=264.0.0&type=5)**  
    Know exactly where a contract is in the signing process and keep deals on track. Update an envelope's status to view each recipient's signing progress for the contract.
- **[Add Clauses to Quotes from Your Clause Library](https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_contracts_add_clauses_to_quotes.htm&release=264.0.0&type=5)**  
    Before generating a document, sales reps can now search and add pre-approved clauses to quotes, such as standard warranty disclaimers, payment terms, delivery conditions. Reps can then customize standard language with deal-specific details. Choose which clauses are available by adding them to the Quote Special Terms component in your Quote page layout.
- **[Use Salesforce Contracts with Lightning Platform Licenses](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_lpp_licenses.htm&release=264.0.0&type=5)**  
    Now you can pair Salesforce Contracts with Lightning Platform Starter or Lightning Platform Plus, reducing licensing costs for organizations that need contract lifecycle management without full CRM capabilities. Some Salesforce Contracts capabilities depend on features that aren't included with Lightning Platform licenses. Previously, Salesforce Contracts required a Core CRM license, such as Sales Cloud or Service Cloud.
- **[New and Changed Objects in Document Generation and Contracts](https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_contracts_newandchanged_objects.htm&release=264.0.0&type=5)**  
    Do more with these new and changed Document Generation and Contracts objects.
- **[New Connect REST APIs in Salesforce Contracts](https://help.salesforce.com/s/articleView?id=release-notes.rn_contracts_new_connect_rest_apis.htm&release=264.0.0&type=5)**  
    Bring AI-assisted risk review and playbook standards into your contract workflows. Start an asynchronous risk analysis for a contract document version and a poll for its findings. Also, create a playbook version from a content document, and retrieve the playbook content chunks that best match a passage of contract text.