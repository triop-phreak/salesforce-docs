---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e56035d6af4e9bccd85e288887604f7f32e13163762a4ccabf15c4cbed2bd4da
title: Lifecycle Center MCP Tools and Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_mcp_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe864c6e2e426031fa06e7d5abcdb4c8a1d9ad45bfb17b9b9722411b6ff21f4f
description: Accelerate your DevOps application lifecycle with Lifecycle Center MCP tools and skills. Use natural-language prompts in your IDE to interact with Lifecycle Center, or use skills to automate release workflows. MCP tools and skills simplify and standardize Lifecycle Center workflows.
products:
  - Salesforce Platform
release: "264"
---
# Lifecycle Center MCP Tools and Skills

Accelerate your DevOps application lifecycle with Lifecycle Center MCP tools and skills. Use natural-language prompts in your IDE to interact with Lifecycle Center, or use skills to automate release workflows. MCP tools and skills simplify and standardize Lifecycle Center workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Lifecycle Center MCP tools may be used by, or in connection with, tools, including Salesforce Services, that consume paid credits or entitlements.

## Lifecycle Center MCP Tools

The Salesforce DX MCP server provides Lifecycle Center tools that large language models (LLMs) use to securely read, manage, and operate Lifecycle Center resources. From Agentforce in your IDE, use natural-language prompts to interact with Lifecycle Center. The MCP server translates natural-language prompts into API calls and CLI commands for complex DevOps tasks.

Interested in learning more about MCP servers? See [MCP Solutions for Developers](https://developer.salesforce.com/docs/ai/agentforce/guide/mcp.html).

## Lifecycle Center Skills

Lifecycle Center skills contain specialized instructions based on domain knowledge, such as your team's DevOps standards and workflows. Use skills to automate repeatable DevOps workflows, such as managing work items or promoting changes. Provide a natural-language prompt, and the matching skill runs the required Git and Salesforce CLI `sf` commands for your Lifecycle Center org.

To explore available skills, see the [sf-skills repository](https://github.com/forcedotcom/sf-skills).

## Compare Lifecycle Center Skills and MCP Tools

Both skills and MCP tools use natural-language prompts to manage Lifecycle Center resources, but their execution models differ.

|   | MCP Tools | Skills |
| --- | --- | --- |
| Description | A callable function exposed by the Salesforce DX MCP server that gives AI coding tools real-time access to Lifecycle Center data and actions. | Plain-text guidance that defines specific Lifecycle Center workflows for AI coding tools to follow. |
| Execution | Triggers discrete, structured API calls to retrieve data or run single actions in Lifecycle Center. | Guides the AI coding tool through sequential commands and requests user input at predefined steps to automate multistage workflows. |
| Setup | Host the Salesforce DX MCP server and configure authentication for Lifecycle Center. | Add skill files to your repository. No server hosting required. |
| Best For | Interactive tasks that require live data, such as checking pipeline health or work item status. | Repeatable tasks that require standardized team practices and custom DevOps norms. |

## Benefits of Lifecycle Center MCP Tools and Skills

- Streamline DevOps processes. Manage work items, create pull requests, and deploy metadata using natural language.
- Reduce deployment cycle time.
- Identify risks early and use AI-assisted guidance to resolve issues such as merge conflicts.
- Implement standardized workflows and DevOps best practices across projects and teams.
- Automate work item workflows from the command line without an IDE.
- Use encrypted authentication files and approved Salesforce org access to enhance security, support data retention, and prevent data leaks.

- **[Lifecycle Center Skills](https://help.salesforce.com/s/articleView?id=platform.devops_center_skills.htm&release=264.0.0&type=5)**  
    Lifecycle Center skills are reusable instruction packages that enable AI coding tools to set up, query, test, and operate Lifecycle Center according to your team's DevOps standards and workflows.
- **[Access Lifecycle Center MCP Tools](https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_access_tools.htm&release=264.0.0&type=5)**  
    Set up Salesforce DX MCP Server for use with Agentforce Vibes IDE, integrated with Agentforce Vibes Extension as the MCP client. Use prompts in Agentforce, a part of Agentforce Vibes Extension, to do common DevOps tasks, like managing work items, and resolving merge conflicts.
- **[Manage the Work Item Lifecycle with Lifecycle Center MCP Tools and Skills](https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_work_item_management.htm&release=264.0.0&type=5)**  
    Use Lifecycle Center MCP tools and skills to manage your work item’s lifecycle end-to-end. Handle work item creation, code changes, pull requests, and promotions using natural language prompts through your IDE, or automate these actions headlessly with Lifecycle Center skills.
- **[Resolve Merge Conflicts with Lifecycle Center MCP Tools](https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_resolve_merge_conflicts.htm&release=264.0.0&type=5)**  
    Detect, analyze, and resolve merge conflicts directly within your workflow. You can start this process using the Resolve with Agentforce option in the Lifecycle Center UI, which opens the Agentforce Vibes IDE with the Agentforce Vibes Extension and adds the conflict details to your prompt.
- **[Resolve Deployment Failures with Lifecycle Center MCP Tools](https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_resolve_deployment_failure.htm&release=264.0.0&type=5)**  
    When a deployment fails, the Lifecycle Center MCP tools analyze the logs to find the problem and provide clear explanations or steps to fix it.
- **[Tool Descriptions](https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_tool_desc.htm&release=264.0.0&type=5)**  
    Find detailed descriptions and sample prompts for each tool.