---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f41056bc3df3716279f604a5432cfc37cad4cb297e4ff1011aefb9ae938bb8de
title: Resolve Merge Conflicts by Using DevOps Center MCP Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_mcp_resolve_usecase.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_resolve_usecase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0fbcab534d3f3a6a0fe3e9cd4d7dac893d9813eee16fd845bd84938ef919930
description: Resolve merge conflicts by using natural language prompts. The provided prompts are examples that you can customize to suit your needs. The sample response varies based on the LLM that you use.
products:
  - Salesforce Platform
release: "264"
---
# Resolve Merge Conflicts by Using DevOps Center MCP Tools

Resolve merge conflicts by using natural language prompts. The provided prompts are examples that you can customize to suit your needs. The sample response varies based on the LLM that you use.

## Access the DevOps Center MCP Tools

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note This article provides information about the DevOps Center managed package. Starting in April 2026, Salesforce offers Lifecycle Center. For information about the new version, see [Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.next_generation_devops_center.htm&release=264.0.0&type=5 "Lifecycle Center (formerly next-generation DevOps Center) brings modern DevOps best practices to your team with an AI-powered, click-based user interface (UI). Built on the principles of DevOps Center (Managed Package), Lifecycle Center serves as a central development hub where your team can collaborate—with built-in governance that keeps coding agents and users safe and compliant."). 

To resolve merge conflicts that occur during DevOps Center promotions, install and configure Salesforce DX MCP Server to use DevOps Center MCP tools.

Before you use the DevOps Center MCP tools, review the [Salesforce DX MCP Server prerequisites](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_mcp_get_started.htm) and make sure that you have:

- An org with DevOps Center installed and configured
- A DevOps Center project connected to a version control system
- An IDE, such as Agentforce Vibes IDE or Visual Studio Code (VS Code), that your Salesforce admin has accepted the Terms and Conditions for
- A configured IDE project. To learn how, see [Create Projects](https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-create-projects.html).
- An IDE installed in the same Salesforce org where your DevOps Center is installed. Connect and authenticate your IDE to this org.
- A cloned project repository open in your IDE’s workspace
- An MCP client, such as the Agentforce Vibes Extension. For setup instructions, see [Set Up Agentforce Vibes Extension](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/einstein-setup.html).

Salesforce DX MCP Server is preconfigured in Agentforce Vibes Extension. Open your IDE and turn on Salesforce DX MCP Server in Agentforce Vibes Extension. See [Enable Salesforce DX MCP Server](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/devagent-mcp.html#enable-salesforce-dx-mcp-server). 

You interact with the server by entering natural language prompts in Agentforce. Agentforce Vibes is available from the Activity Bar and includes a chat window where you enter your prompts. For examples of prompts that you can use, see [Resolve Merge Conflicts](https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_resolve_usecase.htm&release=264.0.0&type=5 "Resolve merge conflicts by using natural language prompts. The provided prompts are examples that you can customize to suit your needs. The sample response varies based on the LLM that you use.").

To use VS Code as the MCP client, see [Quick Start Using the VS Code With Copilot MCP Client (Beta)](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_mcp_get_started.htm).

## 1\. Detect and Analyze a Specific Conflict

Prompt

“Help me understand the conflict in the Admin.profile-meta.xml file.”

How It Works

The `detect_devops_center_merge_conflict` tool analyzes a specific merge conflict to provide intelligent resolution options. In three steps, the tool:

1. Checks out the corresponding work item branch in your local environment
2. Attempts to merge the work item branch into the target branch
3. Explains the conflicts and suggests a resolution if any are detected

Sample Response 

“I analyzed the conflict in `force-app/main/default/profiles/Admin.profile-meta.xml`. Here are your options:

- **Take Incoming Changes**: Keep the changes from the target branch and discard the work item branch’s changes.
- **Take Current Changes**: Keep the changes from the work item branch and override the target branch’s changes wherever conflicts occur.

How would you like to proceed?”

## 2\. Resolve the Merge Conflict

Prompt 

“Resolve the conflict in Admin.profile-meta.xml by keeping the incoming changes.”

How It Works 

The `resolve_devops_center_merge_conflict` tool applies your chosen resolution strategy to the specified file. In three steps, the tool:

1. Reads the content of the conflicting file
2. Replaces the entire conflict block with the content from your chosen strategy—in this case, the incoming changes
3. Writes the modified content back to the file and stages the resolved file using `git add`
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_important.png)
    
    Important You must commit the AI-suggested changes as a final step.

Sample Response 

“Success! The conflict in force-app/main/default/profiles/Admin.profile-meta.xml has been resolved by accepting the incoming changes from the dev branch. The file has been staged. Please review and commit when you’re ready.”

#### See Also

- [Agentforce Vibes IDE: Supported Editions](https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-supported-editions.html)