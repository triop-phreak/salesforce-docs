---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c85abe08b4c6694901d5667716651e2e5a943b29550fcb84395f6f824dba0da1
title: Manage Request for Proposals with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_rfp_mgmt_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_rfp_mgmt_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bda348b017d4648be89b17810482014cd8978ac1aaf4540b2c59201fcf5c1e38
description: Automate and customize request for proposal (RFP) processing in Salesforce by using AI tools. Generate RFP records, extract document summaries, and save them in opportunities or standalone record. When standard summaries omit required planning attributes, add custom fields and configure prompt templates to extract tailored data into updated summary versions.
products:
  - Media
release: "264"
---
# Manage Request for Proposals with AI Tools

Automate and customize request for proposal (RFP) processing in Salesforce by using AI tools. Generate RFP records, extract document summaries, and save them in opportunities or standalone record. When standard summaries omit required planning attributes, add custom fields and configure prompt templates to extract tailored data into updated summary versions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

Use these features to automate and customize Request for Proposal (RFP) processing in Salesforce:

- RFP Summarization: Process a new RFP from start to finish. The tool verifies environment readiness, identifies the account in the document (or prompts you to pick or create one), creates the Request for Proposal record, and presents the extracted summary. You can save the summary and create an opportunity, save the summary only, or discard it.
- Summarization Field Extension: Add custom attributes when a standard summary omits required planning data. Select a suggested field (such as Key Milestones) or enter a custom field name. The tool creates the custom field and configures a prompt template override to extract it. After you grant field-level security (FLS) manually, the tool regenerates the summary as a new version that includes the field.

## Scenario

Gotham Media sells advertising across TV, digital, and out-of-home. Sarah is a media planner with Gotham Media.

On Monday morning, Cloud Kicks sends Gotham Media a 40-page RFP for a regional summer campaign. Sarah needs the request logged in to Salesforce before her afternoon planning call. In the tool interface, Sarah enters the 'Run RFP workflow for document Cloud Kicks RFP' prompt. The tool automatically performs a pre-flight check—confirming a 200 OK environment status, required objects, and configured Generative AI prompt templates.

The tool reads the document and identifies the advertiser as Cloud Kicks. Because the org lacks an exact match, the tool pauses and presents two suggested accounts, letting Sarah to select the correct record. After it’s matched, the tool creates a Request for Proposal record, uploads the RFP document to Files or Notes & Attachments. It then runs an extraction prompt template to generate a document summary and validity score.

After verifying the accuracy of the summary, Sarah saves the summary and creates an opportunity. The tool creates and links a summary version record, Request for Proposal record, and opportunity record. The opportunity record includes stage and close date details.

When reviewing the Cloud Kicks summary, Sarah notices that it omits key planning milestones: the submission deadline, flight start date, and review dates. Because these dates drive the planning workflow, Sarah requires them in all future RFP summaries.

Sarah initiates the field extension in the tool interface by entering 'add new field for RFP summarization.' The tool analyzes the document, suggests new attributes, and Sarah selects Key Milestones. After confirming that the field doesn't exist, the tool automatically creates a custom field on the Request for Proposal Summary Version object. It then creates a prompt template override, and activates the new prompt template version to extract the field.

Because the tool can't assign field-level security (FLS) headlessly, it pauses until Sarah or an admin grants field access. After the tool verifies the permissions, Sarah confirms the summary regeneration. The tool creates Version 2 of the summary version record with key milestones included. It preserves Version 1 on the record and enables automatic extraction of this field for all future RFPs.

- **[Requirements for Managing Request for Proposals with AI Tools](https://help.salesforce.com/s/articleView?id=ind.media_headless_rfp_mgmt_requirements.htm&release=264.0.0&type=5)**  
    Before setting up and using the feature, provision your Media Cloud org with the required features and permissions. Next, turn on the Headless 360 Model Context Protocol (MCP) Server. Then, connect Claude Code or Agentforce Vibes with the Salesforce Development plugin and Salesforce CLI.
- **[Design Considerations for Request for Proposal Management](https://help.salesforce.com/s/articleView?id=ind.media_headless_rfp_mgmt_design_cons.htm&release=264.0.0&type=5)**  
    Keep these design considerations in mind when you set up Request for Proposal (RFP) management with AI tools.
- **[Set up and Manage Request for Proposals with AI Tools](https://help.salesforce.com/s/articleView?id=ind.media_headless_rfp_mgmt_setup_use_ai_intro.htm&release=264.0.0&type=5)**  
    Process request for proposal (RFP) documents, generate structured summaries, and create linked records with Claude Code or Agentforce Vibes. Customize summary attributes with custom fields and prompt templates to capture tailored metrics into summary records.