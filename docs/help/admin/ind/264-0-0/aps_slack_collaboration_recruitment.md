---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49e0f33fb0c4633aba3b6afaf1566c9c8e5608a9173285ebea7a0a9ef1a0d2e2
title: Slack Collaboration Hub for Public Sector Recruitment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_slack_collaboration_recruitment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_slack_collaboration_recruitment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5683adeb2f4c53241e14f9e36ae029b935bb4a2e18f5ac218916bca1175570b
description: Manage your entire recruiting workflow without leaving Slack. With recruitment collaboration in Slack, recruiters and hiring managers work together in dedicated channels — reviewing requisitions, screening candidates, and making hiring decisions in real time.
products:
  - Public Sector
release: "264"
---
# Slack Collaboration Hub for Public Sector Recruitment

Manage your entire recruiting workflow without leaving Slack. With recruitment collaboration in Slack, recruiters and hiring managers work together in dedicated channels — reviewing requisitions, screening candidates, and making hiring decisions in real time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Approving a job requisition triggers Salesforce to automatically create a dedicated Slack channel for the role and add the relevant stakeholders. Each candidate application gets its own channel where your team can discuss, share feedback, and log decisions — replacing back-and-forth email or Chatter threads with a single, auditable workspace.

## Key Capabilities

- View active job requisitions and drill into role details.
- Automatically create requisition and application channels.
- Automatically add participants to Slack channels.
- Use the Candidate Sourcing Agent to identify and engage potential candidates.
- Review applications with AI-generated summaries by using the Application Screening Agent.
- Shortlist candidates and share them with hiring managers for review.

When participants get added as channel members, they have access to the Salesforce record and can collaborate. You can also add a team member to the Slack channel for collaboration without giving them access to the associated Salesforce record.

Three prebuilt flows automatically create a Slack channel and add key stakeholders to the Slack channel when a recruitment requisition record is created. The flows can also be customized to use with other Talent Recruitment Management objects, such as application form records.

- **[Recruitment Slack Collaboration Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_slack_recruitment_prerequisites.htm&release=264.0.0&type=5)**  
    Set up the required connections, permissions, and Slack channel configurations before your team can collaborate on recruitment in Slack.
- **[Create a Recruitment Requisition Record](https://help.salesforce.com/s/articleView?id=ind.aps_slack_recruitment_create_record.htm&release=264.0.0&type=5)**  
    Create a recruitment requisition record to trigger the automated Slack channel creation flow for your hiring team.
- **[Recruitment Flows in Public Sector](https://help.salesforce.com/s/articleView?id=ind.aps_slack_recruitment_flows.htm&release=264.0.0&type=5)**  
    Three prebuilt recruitment flows are available in your org after you complete the prerequisites. Clone and customize them for other objects.