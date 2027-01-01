---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cabffc22d3aa6edc9715869bb286803154363668199b3fd8232fe3522f39327e
title: Summarize Request for Proposals with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_rfp_mgmt_summarize_with_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_rfp_mgmt_summarize_with_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2001ee18e0f0df9220b0f48276b93eb705ec5e7b2bc9e335b8e972a7f6655d3
description: Process a Request for Proposal (RFP) document, generate a summary, and create the required Salesforce records with Claude Code or Agentforce Vibes.
products:
  - Media
release: "264"
---
# Summarize Request for Proposals with AI Tools

Process a Request for Proposal (RFP) document, generate a summary, and create the required Salesforce records with Claude Code or Agentforce Vibes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Before you begin, confirm that Claude or Agentforce Vibes and Salesforce CLI are installed. Then, verify that the agent is connected to your org as an authenticated admin. See [Requirements for Request for Proposal Management](https://help.salesforce.com/s/articleView?id=ind.media_headless_rfp_mgmt_requirements.htm&release=264.0.0&type=5 "Before setting up and using the feature, provision your Media Cloud org with the required features and permissions. Next, turn on the Headless 360 Model Context Protocol (MCP) Server. Then, connect Claude Code or Agentforce Vibes with the Salesforce Development plugin and Salesforce CLI.").

1. Open the tool interface and enter Run RFP workflow for document <Document>.
    
    Replace <Document> with the link to the RFP document.
2. Wait for the pre-flight check to complete. The tool automatically verifies the environment status (200 OK), required objects, and generative AI configurations.
3. Wait for the tool to read the document to identify the account. If a match exists, it continues automatically. If no match exists, select an account from the suggested list or create one.
4. Wait for the tool to create the request for proposal record and upload the RFP document to Files or Notes & Attachments.
5. Wait for the tool to extract a summary, evaluate RFP validity, and prompt for approval. Select one of these options:
    - Save the summary and create an opportunity
    - Save the summary only
    - Discard
6. The tool creates and links the summary version, RFP, and opportunity records.