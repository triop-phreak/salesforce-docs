---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed74e712e6c340c98ad0a7ad3770ce366f8151d941f212c23593f2e8782589f1
title: Set Up Document Playbook
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_docplaybook_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 489dacac9502aa8515d5d1bacde4682947c91e51d5861959e2d1820f93b5be54
description: Document Playbook gives your legal and contract teams a single reusable source of negotiation guidelines that Salesforce Contracts uses during risk analysis. When a contract author runs risk analysis, Salesforce matches each modified clause against the active playbook version and flags deviations, nonstandard language, fallback positions, and escalation paths so that reviews align with company policy. Set up licenses, Data 360 indexing, and sharing so that designers can create document playbooks and contract authors can use playbook guidance during risk analysis.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up Document Playbook

Document Playbook gives your legal and contract teams a single reusable source of negotiation guidelines that Salesforce Contracts uses during risk analysis. When a contract author runs risk analysis, Salesforce matches each modified clause against the active playbook version and flags deviations, nonstandard language, fallback positions, and escalation paths so that reviews align with company policy. Set up licenses, Data 360 indexing, and sharing so that designers can create document playbooks and contract authors can use playbook guidance during risk analysis.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

Document Playbook is part of the Salesforce Contracts feature set. When you turn it on, playbook content is stored and indexed in Data 360 (formerly Data Cloud), so risk analysis can retrieve the most relevant guidance for the record type of the contract under review.

Setup spans these areas.

- Document Playbook Management: A single setup toggle enables the feature for your org.
- Document Playbook Data Kit: The data kit creates data streams that ingest playbook content into Data 360 and creates the hybrid search index that risk analysis uses to find relevant guidance.
- Document Playbook Indexing: The indexing configuration specifies which search index Document Playbook uses. The data kit deploys a default index that you can clone to customize chunking, embedding, or preprocessing behavior.
- Sharing: Playbooks are private by default. A sharing rule makes each playbook visible to other designers and to runtime users during risk analysis.
- Completion notification: When the run completes, the author receives an in-app notification indicating whether the analysis succeeded, was skipped, or failed.

- **[Assign Document Playbook Licenses and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_assign_perms.htm&release=264.0.0&type=5)**  
    Assign the permission set license and permission sets that match each user persona. Designers create and manage playbooks. Contract authors consult playbook guidance during risk analysis.
- **[Turn On Document Playbook Management](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_turn_on.htm&release=264.0.0&type=5)**  
    When you turn on Document Playbook, playbook content is stored and indexed in Data 360 (formerly Data Cloud), so risk analysis can retrieve the most relevant guidance for the record type of the contract under review. Document Playbook requires a Data 360 license.
- **[Deploy the Document Playbook Data Kit](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_deploy_datakit.htm&release=264.0.0&type=5)**  
    Use the Document Playbook Data Kit to create the data streams and hybrid search index that ingest and index playbook content in Data 360. The data kit is a single deployable bundle and is the recommended setup path.
- **[Configure Document Playbook Indexing](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_configure_indexing.htm&release=264.0.0&type=5)**  
    Indexing controls how the playbook content is grouped into segments in Data 360 (Data Cloud). During risk analysis, Salesforce matches each contract section against the most relevant segment. Use the index deployed by the data kit, or create a custom index.
- **[Create a Document Playbook Sharing Rule](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_sharing_rule.htm&release=264.0.0&type=5)**  
    Only the owner can access a document playbook’s records. To give other users access to a playbook, create sharing rules to provide the appropriate access.
- **[Manually Configure Document Playbook Data Streams and Search Index](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_manual_index.htm&release=264.0.0&type=5)**  
    If you don't want to use the index that the Document Playbook Data Kit creates, manually set up the data streams and search index that ingest and index playbook content in Data 360. Start here to give the Data Cloud Salesforce Connector the required permissions, and then complete the data streams and search index child tasks. The Document Playbook Data Kit deployment remains the recommended configuration.