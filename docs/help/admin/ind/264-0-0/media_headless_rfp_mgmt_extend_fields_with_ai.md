---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1f86165098bdd73e7f746eab0b8ea391682f6ab3cf75d381268d7c448f34a64
title: Enhance RFP Summaries with Custom Fields with AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_rfp_mgmt_extend_fields_with_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_rfp_mgmt_extend_fields_with_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6eb3682bb49a937801504aa507bd50b4c9e8d36735723c17a19944d65895fbdd
description: Automate request for proposal (RFP) document processing to generate structured summaries and linked Salesforce records by using Claude Code or Agentforce Vibes. Extend summary capabilities by adding custom fields and prompt templates to capture tailored business attributes automatically.
products:
  - Media
release: "264"
---
# Enhance RFP Summaries with Custom Fields with AI

Automate request for proposal (RFP) document processing to generate structured summaries and linked Salesforce records by using Claude Code or Agentforce Vibes. Extend summary capabilities by adding custom fields and prompt templates to capture tailored business attributes automatically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Before you begin, confirm that Claude or Agentforce Vibes and Salesforce CLI are installed. Then, verify that the agent is connected to your org as an authenticated admin. See [Requirements for Request for Proposal Management](https://help.salesforce.com/s/articleView?id=ind.media_headless_rfp_mgmt_requirements.htm&release=264.0.0&type=5 "Before setting up and using the feature, provision your Media Cloud org with the required features and permissions. Next, turn on the Headless 360 Model Context Protocol (MCP) Server. Then, connect Claude Code or Agentforce Vibes with the Salesforce Development plugin and Salesforce CLI.").

1. Open the tool interface and enter Add new field for RFP summarization.
    
    The tool suggests a list of new attributes useful to capture, for example, `Key Milestones`.
2. Select one of the tool's suggestions or manually type the name of the new field that you want to add.
3. After you select a field, the tool verifies that the field doesn't exist and follows this plan:
    1. Create a custom field on the Request for Proposal Summary Version object.
    2. Create a prompt template override.
    3. Activate the updated prompt template version to extract the field.
4. The tool prompts you to grant field-level security (FLS) permissions manually. Complete these steps:
    1. From Setup, in the Quick Find box, enter Profiles or Permission Sets, and then select **Profiles** or **Permission Sets**.
    2. Select the relevant profile or permission set.
    3. In **Object Settings**, select the Request for Proposal Summary Version object, and then click **Edit**.
    4. For the new custom field, select **Visible**. Make sure that you haven't selected **Read-Only**.
    5. Save your changes.
    6. Return to the tool interface and confirm that you've granted FLS permissions. The tool verifies permissions before continuing.
5. After tool verifies FLS permissions, when the tool prompts to regenerate the summary, select **Yes**.
    
    The tool generates a new version (such as Version 2) of the Summary Version record containing your custom field data