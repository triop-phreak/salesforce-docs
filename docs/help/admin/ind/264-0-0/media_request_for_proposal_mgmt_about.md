---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b30293c34f7756d62cc19dd12c0491b94b007666bd0c47c6c627bf54433797b
title: Request for Proposals Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_request_for_proposal_mgmt_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d8f94edc0213c6b110795dee89e1dd8b425e74f383f0be87f903b9b7d25a874
description: Request for Proposal (RFP) management in Media Cloud helps your sales team move from disconnected emails and documents to an AI-assisted workflow. Centralize requests for proposals (RFPs), use AI to create structured summaries, and track changes as RFP documents evolve.
products:
  - Media
release: "264"
---
# Request for Proposals Management

Request for Proposal (RFP) management in Media Cloud helps your sales team move from disconnected emails and documents to an AI-assisted workflow. Centralize requests for proposals (RFPs), use AI to create structured summaries, and track changes as RFP documents evolve.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth and Media Cloud- Advanced. This feature requires an Agentforce license.</td></tr></tbody></table>

RFPs can range from short emails to detailed, multisection documents. Add those source materials to an RFP record, and then select the files that you want AI to analyze. Before saving the extracted information, review and edit it. This human review helps you maintain control over what becomes part of the RFP summary.

When requirements change or new documents arrive, extract the information again and compare it with the current summary. You can select the preferred value for individual fields and save your selections as a new version. Previous summary versions remain available from the RFP record.

You can export a summary as a PDF for internal sharing and report on the RFPs that your organization receives, responds to, and wins.

The feature includes several key functional areas:

- Request for proposal record—the parent record representing a specific RFP, related to an account (or other deal-related record). Attach the documents here and start the process. You can link a single RFP record to multiple opportunities.
- RFP documents—the source files (Salesforce Files) attached to the RFP record. These files are the raw input AI reads to perform extraction.
- A Request for Proposal Summary Version contains RFP details that you can update, such as client goals, business problems, legal requirements, budget, and due date. An RFP can have multiple versions, but only one is active and shown on the RFP Summary tab.
- As an RFP changes, create a version to preserve its history or replace the active version to make a correction. Both options keep the RFP data consistent and auditable.

- **[Set Up Request for Proposal Management](https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_setup_about.htm&release=264.0.0&type=5)**  
    Before your sellers can capture and work with Request for Proposal (RFP) records, complete these setup tasks. They grant users access, connect incoming email to your RFP records, and customize AI extraction to your business.
- **[Create and Manage a Request for Proposal](https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_use.htm&release=264.0.0&type=5)**  
    Manage Request for proposals (RFP) by creating or opening an RFP record, uploading source documents, and by using generative AI to extract key details. Review and correct the AI-generated summary and create versions as the RFP evolves.