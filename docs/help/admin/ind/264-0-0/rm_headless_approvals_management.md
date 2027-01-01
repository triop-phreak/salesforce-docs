---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c59f07aa2b6eadafb5e1353c5784209a53d6ba0a7aab8b4ba3a1b1a89652139c
title: Approval Management with an AI Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_headless_approvals_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_headless_approvals_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13c5ee6051f6e21e1e95d08c33a0cc69b1557ac03bbbc40fe8a5b7d088a6b1d4
description: In a guided session, you can keep deals moving through approval by working with your AI agent. Tell the agent what you want, and it submits or recalls a record for approval. You can also approve or reject the approval work items that you receive.
products:
  - Revenue Cloud
release: "264"
---
# Approval Management with an AI Agent

In a guided session, you can keep deals moving through approval by working with your AI agent. Tell the agent what you want, and it submits or recalls a record for approval. You can also approve or reject the approval work items that you receive.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Scenario

You're a sales rep with a quote that needs a discount approval. Instead of leaving your conversation to submit the quote for approval in Lightning Experience, you ask an AI agent connected to the Headless 360 Model Context Protocol (MCP) server (beta) to submit it. The agent asks for your comment and then submits the quote to the applicable approval process. The agent reads back the approval submission, its status, and who it's waiting on. If you change your mind, you can ask the agent to recall the submission. An approver, such as a sales manager, can ask the agent to list your pending approval work items, review one with its full context, and approve or reject it with your comment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion. For more information, see [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

## Requirements

- An org with the Revenue Cloud Advanced license that includes the Revenue Cloud permission set licenses
- An approval process that applies to the record that you submit. To approve or reject a submission, you also need an approval work item that's assigned to you.
- An AI agent, such as Agentforce Vibes or Claude Code, connected to the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html) with access to Revenue Management skills. Agentforce Vibes doesn't require installation. Agentforce Vibes installs, enables, and updates AI skills automatically. You can manage them on the Skills page under Toolkit in Agentforce Vibes. Install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted MCP servers.

## Suggested Technology and Experience

Recommended for sales reps and sales managers who are comfortable running an AI agent against a connected org

## Related Documentation

- [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)
- [Get Started with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)
- [Submit, Recall, and Decide on Approvals with an AI Agent](https://help.salesforce.com/s/articleView?id=ind.rm_headless_approvals_management.htm&release=264.0.0&type=5 "Ask an AI agent to submit a record for approval or recall it, or to approve or reject an approval work item that you received.")
- [Use Advanced Approvals in a Quote](https://help.salesforce.com/s/articleView?id=ind.approvals_use_advanced_approvals_in_a_quote.htm&type=5&language=en_US)

## Agentic Tips

- Describe your goal in your own words. For example:
    - "Submit this quote for approval."
    - "Recall that approval."
    - "Show me my pending approval work items."
    - "Approve the Acme discount."
    - "Reject it, the margin is too low."
    - "Show me the status of the Quantum Bit approval submission."
- Make one request at a time. The agent performs one approval action per request.
- Refer to records by name, such as "the Acme quote," instead of by ID.
- Approve each change. The agent shows a preview and pauses for your confirmation before it writes anything. Read operations require no approval.
- Avoid pasting credentials into a prompt. The agent acts as your authenticated user through the connected org.

## Design Considerations

- The agent performs one approval action per request. It submits, recalls, approves, or rejects one record or approval work item at a time.
- Comments always come from you. The agent asks for a comment and never writes one for you. You can reply "no comment" to continue without one.
- If the approval process needs a first approver, the agent asks you to provide one.
- If no approval process applies to the record, the agent doesn't submit anything and tells you why.
- Only the person who submitted the approval or an approval admin can recall a submission, and only while it's in progress. You can approve or reject only an approval work item that's assigned to you.
- This skill doesn't configure approval processes, such as flows, steps, or approvers.
- If the skill isn't available to you, the agent tells you. It doesn't approve or change records in another way.

- **[Submit, Recall, and Decide on Approvals with an AI Agent](https://help.salesforce.com/s/articleView?id=ind.rm_headless_approvals_management.htm&release=264.0.0&type=5)**  
    Ask an AI agent to submit a record for approval or recall it, or to approve or reject an approval work item that you received.

## Submit, Recall, and Decide on Approvals with an AI Agent

Ask an AI agent to submit a record for approval or recall it, or to approve or reject an approval work item that you received.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d30948e327">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30948e327 ">To submit a record for approval or recall it through an AI agent:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30948e327 ">
                  <p>Run Flows</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Access Revenue Cloud Agentic APIs</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30948e327 ">To approve or reject an approval work item through an AI agent:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30948e327 ">
                  <p>Approval Admin</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Access Revenue Cloud Agentic APIs</p>
                </td>

              </tr>
            </tbody>
          </table>

You need the same permissions as in Lightning Experience and the agentic permission. The agent acts as your authenticated user.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

Before you start:

- [Set up your org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html) for the Salesforce Hosted Model Context Protocol (MCP) servers, including an External Client App with the `mcp_api` scope.
- Activate the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
- [Connect your AI agents](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted MCP servers.

Sales reps submit a record for approval and can recall it. Approvers approve or reject the approval work items they receive. Complete the steps for your role.

### Submit a Record for Approval or Recall It as a Sales Rep

Ask an AI agent to submit a record for approval, check its status, and recall it to withdraw the approval submission.

1. Ask the AI agent to submit a record for approval. For example, "Submit the Quantum Bit quote for approval."
    
    If no approval process applies to the record, the agent doesn't submit it and tells you why. If the process needs a first approver, the agent asks you to provide one.
2. When the agent asks, enter a comment to include or reply "no comment" to continue without one.
    
    The agent never writes a comment for you.
3. Review the approval submission that the agent reads back.
    
    The card shows the record, the approval submission number, who submitted it, your comment, and its status.
4. To check where the approval stands, ask the agent for the status of the approval submission.
    
    The agent reads the submission back from the org and shows its status, such as in progress or approved. To withdraw the submission, you can ask the agent to recall it and confirm. Only the person who submitted the approval or an approval admin can recall it, and only while it's in the in progress status.

### Approve or Reject an Approval Work Item as an Approver

Ask an AI agent to show the approval work items that you receive, and then approve or reject one.

1. Ask the AI agent to show your pending approval work items, and then select one to review. For example, "Show me my pending approval work items."
2. Tell the agent to approve or reject the approval work item, and then enter a comment or reply "no comment."
    
    The agent records your decision with your comment. You can approve or reject only an approval work item request that's assigned to you.