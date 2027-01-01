---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bcbc9a870132190c9e9f19f9a8f15f8c2b5828573daa1761e4281e5febf06f5
title: Manage Flows with AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_with_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_with_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82f46a452f1a7dbfa9bd4ce72612d4692c5c86e9cdaf1fada9cbb2adb7f2fab7
description: Describe the automation that you want, and let AI draft a flow for you. Or edit or summarize an existing flow. Select the tool that fits where you work and what you want to do.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Manage Flows with AI

Describe the automation that you want, and let AI draft a flow for you. Or edit or summarize an existing flow. Select the tool that fits where you work and what you want to do.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

You can use AI to build flows from a plain-English description instead of adding each element yourself. Three options are available. One works in Flow Builder in your org, and the other two work in an external AI app.

## Select a Tool

This table compares where you use each tool, what it does, and when to use it.

   
| Tool | Where You Use It | What You Can Do | When to Use It |
| --- | --- | --- | --- |
| AI in Flow Builder (Beta) | In the Flow AI Agent panel in Flow Builder | Draft, edit, and summarize flows | You want to draft, summarize, or edit flows without leaving Flow Builder. |
| Flow AI in External Apps | In Claude Code or VS Code | Draft, edit, summarize, test, and debug flows | You want to work in Claude Code or VS Code, and you also want to test and debug flows. |
| Flow Author (Beta) | In VS Code | Draft flows | You work in VS Code and want to see the flow as a diagram as you work. |

## Get Ready to Use a Tool

This table shows what to have in place before you start.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:37.5%">
          <col style="width:37.5%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d371109e166">Tool</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d371109e169">Setup</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d371109e172">Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Tool" class="slds-cell-wrap" style="vertical-align:top;" headers="d371109e166 ">AI in Flow Builder (Beta)</td>

            <td data-label="Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d371109e169 ">Turn on Einstein generative AI and the Headless 360 MCP Server in
              Setup.</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d371109e172 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="Tool" class="slds-cell-wrap" style="vertical-align:top;" headers="d371109e166 ">Flow AI in External Apps</td>

            <td data-label="Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d371109e169 ">Activate the Headless 360 MCP Server for Claude Code. Install Agentforce Vibes
              for VS Code.</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d371109e172 ">
              <ul>
                <li>Manage Flow</li>

                <li>For VS Code only: Agentforce Platform Developer and Admin permission set
                  license (PSL)</li>

                <li>For VS Code only: Agentforce Developer and Admin Tools permission set</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Tool" class="slds-cell-wrap" style="vertical-align:top;" headers="d371109e166 ">Flow Author (Beta)</td>

            <td data-label="Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d371109e169 ">Install the Flow Author extension in VS Code, and connect it to your
              org.</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d371109e172 ">
              <ul>
                <li>Manage Flow</li>

                <li>Agentforce Platform Developer and Admin permission set license (PSL)</li>

                <li>Agentforce Developer and Admin Tools permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

- **[Draft, Edit, and Summarize Flows with AI in Flow Builder (Beta)](https://help.salesforce.com/s/articleView?id=platform.flow_build_let_einstein_help_you_build_flows.htm&release=264.0.0&type=5)**  
    Describe what you want to automate, and AI works with you in a conversation to plan and draft a flow, edit an existing flow, or summarize a flow or element.
- **[Build and Manage Flows with AI in Your AI App](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_ai_app.htm&release=264.0.0&type=5)**  
    Use Claude Code or VS Code to generate, edit, summarize, test, and debug flows in your org. Learn about setup, permissions, and activation.
- **[Use Flow Author (Beta) to Build Flows in Visual Studio Code](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_set_up_flow_author.htm&release=264.0.0&type=5)**  
    Build flows using plain English from Visual Studio Code. Install the Flow Author (beta) extension in VS Code, connect it to your org, and describe the flow you want to build.